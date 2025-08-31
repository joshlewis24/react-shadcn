import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });
  const [submitted, setSubmitted] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.feedback) return;
    setSubmitted([...submitted, form]);
    setForm({ name: "", email: "", feedback: "" });
  };

  return (
    <Card className="p-4">
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          placeholder="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <Input
          placeholder="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        <Textarea
          placeholder="Your feedback"
          name="feedback"
          value={form.feedback}
          onChange={handleChange}
        />
        <Button onClick={handleSubmit}>Submit</Button>

        <div className="mt-4 space-y-2">
          {submitted.map((item, i) => (
            <Card key={i} className="p-2">
              <p><b>{item.name}</b> ({item.email})</p>
              <p>{item.feedback}</p>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
