import "./App.css";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoList from "./components/TodoList";

function App() {
  return (
    <Tabs defaultValue="feedback" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="feedback">Feedback Form</TabsTrigger>
        <TabsTrigger value="slideshow">Image Slideshow</TabsTrigger>
        <TabsTrigger value="todo">Todo List</TabsTrigger>
      </TabsList>

      <TabsContent value="feedback" className="mt-6">
        <div className="flex justify-center">
          <FeedbackForm />
        </div>
      </TabsContent>

      <TabsContent value="slideshow" className="mt-6">
        <div className="flex justify-center">
          <ImageSlideshow />
        </div>
      </TabsContent>

      <TabsContent value="todo" className="mt-6">
        <div className="flex justify-center">
          <TodoList />
        </div>
      </TabsContent>
    </Tabs>
  );
}

export default App;
