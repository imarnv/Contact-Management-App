import React, { useState } from 'react';
import { User, Mail, Phone, MessageSquare, Save, Loader2 } from 'lucide-react';

const InputField = ({ icon: Icon, label, name, type = "text", placeholder, error, value, onChange, onBlur }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">
            {label} <span className="text-red-500">*</span>
        </label>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Icon className={`h-5 w-5 ${error ? 'text-red-400' : 'text-slate-400'}`} />
            </div>
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg text-sm bg-white transition-all
          ${error
                        ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
                        : 'border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm hover:border-slate-300'
                    }`}
                placeholder={placeholder}
            />
        </div>
        {error && <p className="mt-1.5 text-xs text-red-600 ml-1 flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-red-600 inline-block"></span>
            {error}
        </p>}
    </div>
);

const ContactForm = ({ onAddContact }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [touched, setTouched] = useState({});

    const validate = (name, value) => {
        let error = '';
        switch (name) {
            case 'name':
                if (!value.trim()) error = 'Name is required';
                break;
            case 'email':
                if (!value) error = 'Email is required';
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Invalid email format';
                break;
            case 'phone':
                if (!value) error = 'Phone is required';
                else if (!/^\d{10}$/.test(value)) error = 'Must be exactly 10 digits';
                break;
            default:
                break;
        }
        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (touched[name] || value) {
            setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validate(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setTouched({ name: true, email: true, phone: true });
            return;
        }

        setIsSubmitting(true);
        try {
            await onAddContact(formData);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTouched({});
            setErrors({});
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const isFormValid = !errors.name && !errors.email && !errors.phone &&
        formData.name && formData.email && formData.phone;

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-800">Add New Contact</h2>
                <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                    Standard Form
                </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <InputField
                    icon={User}
                    label="Full Name"
                    name="name"
                    placeholder="e.g. Test Name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.name && errors.name}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField
                        icon={Mail}
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="sample@gmail.com"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email && errors.email}
                    />

                    <InputField
                        icon={Phone}
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        placeholder="10-digit number"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.phone && errors.phone}
                    />
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Message (Optional)</label>
                    <div className="relative">
                        <div className="absolute top-3 left-3 pointer-events-none">
                            <MessageSquare className="h-5 w-5 text-slate-400" />
                        </div>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={4}
                            className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm placeholder-slate-400 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm hover:border-slate-300 transition-all"
                            placeholder="Additional notes about this contact..."
                        />
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={!isFormValid || isSubmitting}
                        className={`w-full md:w-auto px-6 py-2.5 rounded-lg text-sm font-semibold text-white shadow-md transition-all flex items-center justify-center gap-2
              ${!isFormValid || isSubmitting
                                ? 'bg-slate-400 cursor-not-allowed shadow-none'
                                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transform active:scale-95'}`}
                    >
                        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        {isSubmitting ? 'Saving...' : 'Save Contact'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
