import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const web3FormData = new FormData();
      web3FormData.append("access_key", "c87cf4af-1712-4d0b-9e52-dd963fa5b94c"); // 🔑 replace with your Web3Forms access key
      web3FormData.append("name", formData.name);
      web3FormData.append("phone", formData.phone);
      web3FormData.append("email", formData.email);
      web3FormData.append("message", formData.message);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: web3FormData,
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Message Sent!",
          description: "Thank you for your message! I will get back to you soon.",
        });
        setFormData({ name: "", phone: "", email: "", message: "" });
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to send message. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9505693425",
      gradient: "from-orange-500 to-red-500 dark:from-purple-500 dark:to-blue-500",
    },
    {
      icon: Mail,
      label: "Email",
      value: "prashanthchittimalla2@gmail.com",
      gradient: "from-red-500 to-orange-600 dark:from-blue-500 dark:to-indigo-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, Telangana",
      gradient: "from-orange-600 to-yellow-500 dark:from-green-500 dark:to-emerald-500",
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/prashanth-chittimalla/", gradient: "from-blue-600 to-blue-700" },
    { icon: Github, href: "https://github.com/Prashanth4333/", gradient: "from-gray-700 to-gray-800" },
    // { icon: Twitter, href: "#", gradient: "from-blue-400 to-blue-500" },
    { 
      icon: Mail, 
      href: "mailto:prashanthchittimalla2@gmail.com", 
      gradient: "from-red-500 to-red-600" 
    },
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's discuss your next project or explore collaboration opportunities
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-foreground mb-6" data-testid="text-send-message">Send Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="form-contact">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-foreground">Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-input border-border text-foreground placeholder-muted-foreground focus:border-orange-500 dark:focus:border-purple-500"
                    placeholder="Your Name"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="bg-input border-border text-foreground placeholder-muted-foreground focus:border-orange-500 dark:focus:border-purple-500"
                    placeholder="Your Phone Number"
                    data-testid="input-phone"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email" className="text-foreground">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-input border-border text-foreground placeholder-muted-foreground focus:border-orange-500 dark:focus:border-purple-500"
                  placeholder="your.email@example.com"
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="text-foreground">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="bg-input border-border text-foreground placeholder-muted-foreground focus:border-orange-500 dark:focus:border-purple-500 resize-none"
                  placeholder="Tell me about your project or just say hello..."
                  data-testid="textarea-message"
                />
              </div>
              
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 dark:from-purple-500 dark:to-blue-500 dark:hover:from-purple-600 dark:hover:to-blue-600 px-8 py-4 text-white font-semibold transition-all duration-300 transform hover:scale-105"
                data-testid="button-submit"
              >
                <Send className="mr-2 h-4 w-4" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
          
          {/* Contact Information */}
          <div className="space-y-8">
            <motion.div
              className="bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-6" data-testid="text-contact-info">Contact Information</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-12 h-12 bg-gradient-to-r ${info.gradient} rounded-lg flex items-center justify-center mr-4`}>
                      <info.icon className="text-white h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">{info.label}</p>
                      <p className="text-foreground font-medium" data-testid={`text-${info.label.toLowerCase()}`}>
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* Social Links */}
            <motion.div
              className="bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-foreground mb-6" data-testid="text-connect">Connect With Me</h3>
              
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-gradient-to-r ${social.gradient} rounded-lg flex items-center justify-center text-white hover:opacity-80 transition-all duration-300 transform hover:scale-110`}
                    data-testid={`link-social-${index}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
