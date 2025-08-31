import React from "react";
import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="p-6 grid gap-8 md:grid-cols-3">
      <FeedbackForm />
      <ImageSlideshow />
      <TodoList />
    </div>
  );
}
