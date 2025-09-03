import React from 'react'
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Contact = () => {
    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "c3e6e98c-e292-4175-888e-f7acab36c78e");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("");
            toast.success("Form Submitted Successfully")
            event.target.reset();
        } else {
            console.log("Error", data);
            toast.error(data.message)
            setResult("");
        }
    };


    return (
        <motion.div initial={{opacity:0, x:-200}} transition={{duration:1}} whileInView={{opacity:1, x:0}} viewport={{once:true}}
        className='text p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>
            <h1 className='text-2xl sm:text-4xl font-bold text-center mb-2'>Contact <span className='underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
            <p className='text-gray-500 max-w-80 text-center mb-12 mx-auto'>Ready to Make a Move? Let`s Build Your Future Together</p>

            <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>

                <div className='flex flex-wrap'>
                    <div className='w-full md:w-1/2 text-left'>
                        Your Name
                        <input type="text" placeholder='Enter Your Name' name='Name' className='w-full border border-gray-300 px-4 py-3 mt-2 rounded ' required />
                    </div>
                    <div className='w-full md:w-1/2 text-left md:pl-4'>
                        Your Email
                        <input type="email" placeholder='Enter Your Email' name='Email' className='w-full border border-gray-300 px-4 py-3 mt-2 rounded ' required />
                    </div>
                </div>

                <div className='my-6 text-left'>
                    Enter Your Message
                    <textarea name="message" placeholder='Message...' className='w-full border border-gray-300 rounded px-4 py-3 mt-2 h-48 resize-none' required></textarea>
                </div>

                <button type='submit' className='bg-blue-600 text-white py-2 px-12 mb-10 rounded block mx-auto'>{result ? result : "Send Message"}</button>

            </form>
        </motion.div>
    )
}

export default Contact