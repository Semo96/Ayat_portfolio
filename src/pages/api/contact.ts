import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
    console.log('Contact form API called');

    try {
        // Parse form data
        const data = await request.formData();
        const name = data.get('name')?.toString();
        const email = data.get('email')?.toString();
        const subject = data.get('subject')?.toString();
        const message = data.get('message')?.toString();

        console.log('Form data received:', { name, email, subject, message: message?.substring(0, 50) });

        // Validate required fields
        if (!name || !email || !subject || !message) {
            console.error('Missing required fields');
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'All fields are required'
                }),
                {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            console.error('Invalid email format');
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'Invalid email address'
                }),
                {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
        }

        // Web3Forms integration
        const web3formsKey = '2dd2983e-7bfc-4e03-a2fa-23055fb83e58';

        console.log('Sending to Web3Forms...');

        const formData = {
            access_key: web3formsKey,
            name: name,
            email: email,
            subject: subject,
            message: message,
            from_name: 'Ayat Photography Website',
            replyto: email
        };

        console.log('Payload:', JSON.stringify(formData));

        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();
        console.log('Web3Forms response:', result);

        if (result.success) {
            console.log('Email sent successfully');
            return new Response(
                JSON.stringify({
                    success: true,
                    message: 'Your message has been sent successfully!'
                }),
                {
                    status: 200,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
        } else {
            console.error('Web3Forms error:', result);
            return new Response(
                JSON.stringify({
                    success: false,
                    message: result.message || 'Failed to send email'
                }),
                {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
        }

    } catch (error) {
        console.error('Contact form error:', error);
        return new Response(
            JSON.stringify({
                success: false,
                message: error instanceof Error ? error.message : 'Failed to send message. Please try again later.'
            }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    }
};
