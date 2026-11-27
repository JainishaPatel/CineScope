import { Form, useActionData } from "react-router-dom";
import "./Contact.css";

export const contactData = async ({ request }) => {
    try {
        const res = await request.formData();
        const data = Object.fromEntries(res);

        console.log("Contact Form Data:", data);

        return {
            success: true,
            message: `Thank you, ${data.username}! Your message has been received.`,
        };
    } catch (error) {
        console.log("Contact Form Error:", error);
        return {
            success: false,
            message: "Something went wrong. Please try again!",
        };
    }
};

export const Contact = () => {
    const data = useActionData();
    return (
        <main className="contact-page">
            <section className="contact-container">
                <div className="contact-info">
                    <span className="contact-tag">Get In Touch</span>

                    <h1>
                        Let's Talk About
                        <span> Magic!</span>
                    </h1>

                    <p>
                        Have a question, suggestion, or feedback? We'd love to
                        hear from you. Send us a message and let's connect!
                    </p>

                    <div className="contact-note">
                        <h3>Wizarding World</h3>
                        <p>
                            Your thoughts and suggestions help us make this
                            magical experience even better.
                        </p>
                    </div>
                </div>

                <div className="contact-form-card">
                    <h2>Send Us a Message</h2>

                    <Form
                        className="contact-form"
                        method="POST"
                        action="/contact"
                    >
                        <div className="form-group">
                            <label htmlFor="username">Username</label>
                            <input
                                type="text"
                                name="username"
                                id="username"
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="abc123@gmail.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                name="message"
                                id="message"
                                placeholder="Write your message here..."
                                rows="6"
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="contact-btn">
                            Send Message
                        </button>
                    </Form>
                    {data && (
                        <p
                            className={
                                data.success ? "success-msg" : "error-msg"
                            }
                        >
                            {data.message}
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
};
