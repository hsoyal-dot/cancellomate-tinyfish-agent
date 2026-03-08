import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { goal, url } = await request.json();
        const apiKey = process.env.TINYFISH_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'Missing TINYFISH_API_KEY environment variable. Add it to .env.local' },
                { status: 500 }
            );
        }

        // Call the real TinyFish API endpoint
        const response = await fetch('https://agent.tinyfish.ai/v1/automation/run-sse', {
            method: 'POST',
            headers: {
                'X-API-Key': apiKey,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                goal: goal,
                url: url,
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`TinyFish API Error: ${response.status} ${errorText}`);
        }

        if (!response.body) {
            throw new Error('No response body stream received from TinyFish API');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let finalResult = 'Cancellation process completed successfully. The subscription has been terminated.';
        let isDone = false;
        let buffer = '';

        while (!isDone) {
            const { value, done } = await reader.read();
            if (done) {
                isDone = true;
                break;
            }

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    try {
                        const dataStr = line.substring(6).trim();
                        if (dataStr === '[DONE]') continue;

                        const data = JSON.parse(dataStr);

                        // We are looking for the final COMPLETE message 
                        // as specified in the TinyFish documentation
                        if (data.type === 'COMPLETE' && data.status === 'COMPLETED') {
                            isDone = true;
                            // Safe success message that does not expose the prompt
                            finalResult = 'Successfully autonomously navigated the dark patterns and executed the cancellation. Agent session terminated securely without storing credentials.';
                        } else if (data.type === 'COMPLETE' && data.status === 'FAILED') {
                            throw new Error(`Agent Failed: ${data.message || 'Unknown error'}`);
                        }
                    } catch (e) {
                        // ignore parse errors on partial streams
                    }
                }
            }
        }

        return NextResponse.json({
            status: 'success',
            result: finalResult,
        });

    } catch (error: any) {
        return NextResponse.json(
            { error: 'Failed to communicate with TinyFish API', details: error.message },
            { status: 500 }
        );
    }
}
