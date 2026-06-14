import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
  },
};

const ContactForm = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_id',
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_id',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'public_key'
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <motion.form
      ref={formRef}
      className="contact-form"
      onSubmit={handleSubmit}
      variants={formVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="contact-form-row">
        <div className="contact-form-field">
          <label className="contact-form-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="contact-form-input"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
        </div>
        <div className="contact-form-field">
          <label className="contact-form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="contact-form-input"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
        </div>
      </div>
      <div className="contact-form-field">
        <label className="contact-form-label" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className="contact-form-input contact-form-textarea"
          placeholder="Tell me about your project..."
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          disabled={status === 'sending'}
        />
      </div>
      <motion.button
        type="submit"
        className="contact-form-submit"
        disabled={status === 'sending'}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        <AnimatePresence mode="wait">
          {status === 'sending' ? (
            <motion.span
              key="sending"
              className="contact-form-btn-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Loader2 size={16} className="spin" />
              Sending...
            </motion.span>
          ) : status === 'success' ? (
            <motion.span
              key="success"
              className="contact-form-btn-content"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <CheckCircle2 size={16} />
              Sent!
            </motion.span>
          ) : status === 'error' ? (
            <motion.span
              key="error"
              className="contact-form-btn-content"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <AlertCircle size={16} />
              Failed. Try again
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              className="contact-form-btn-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Send size={16} />
              Send Message
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.form>
  );
};

export default ContactForm;
