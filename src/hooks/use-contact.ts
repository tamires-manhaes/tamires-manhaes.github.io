import { useEffect, useState } from 'react';

type ContactForm = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

export function useContact(
  onSuccess?: () => void,
  onError?: (message: string) => void,
) {
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    topic: 'consulting',
    message: '',
  });

  // Listens for topic preselect requests (e.g. CTA buttons elsewhere on the
  // page dispatching `new CustomEvent('tamires:contact-topic', { detail: 'consulting' })`).
  useEffect(() => {
    const onPreselect = (e: Event) => {
      const topic = (e as CustomEvent<string>).detail;
      setFormData((prev) => ({ ...prev, topic }));
    };
    window.addEventListener('tamires:contact-topic', onPreselect);
    return () =>
      window.removeEventListener('tamires:contact-topic', onPreselect);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = (await response.json()) as { error?: string };

      if (response.ok && !result.error) {
        setStatus('ok');
        setFormData({ name: '', email: '', topic: 'consulting', message: '' });
        onSuccess?.();
      } else {
        const msg = result.error || 'Something went wrong. Please try again.';
        setStatus(msg);
        onError?.(msg);
      }
    } catch (error) {
      const msg = `An error occurred. Please try again: ${error}`;
      setStatus(msg);
      onError?.(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    handleChange,
    handleSubmit,
    isLoading,
    status,
  };
}
