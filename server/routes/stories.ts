import { RequestHandler } from "express";

interface UploadedStory {
  title: string;
  excerpt: string;
  categories: string[];
  date: string;
  image: string;
  content?: string;
}

interface UploadResponse {
  success: boolean;
  message: string;
  story?: {
    id: number;
    title: string;
    excerpt: string;
    categories: string[];
    date: string;
    image: string;
    content?: string;
    readTime: string;
    featured: boolean;
  };
}

let stories: any[] = [];
let nextId = 22;

export const handleUploadStory: RequestHandler<
  unknown,
  UploadResponse,
  UploadedStory
> = (req, res) => {
  try {
    const { title, excerpt, categories, date, image, content } = req.body;

    if (!title || !excerpt || !categories || !date || !image) {
      res.status(400).json({
        success: false,
        message: "Missing required fields: title, excerpt, categories (array), date, image",
      });
      return;
    }

    if (!Array.isArray(categories) || categories.length === 0) {
      res.status(400).json({
        success: false,
        message: "categories must be a non-empty array of strings",
      });
      return;
    }

    const newStory = {
      id: nextId++,
      title,
      excerpt,
      categories,
      date,
      image,
      content: content || "",
      readTime: "5 min read",
      featured: false,
    };

    stories.push(newStory);

    res.status(201).json({
      success: true,
      message: "Story uploaded successfully",
      story: newStory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error uploading story",
    });
  }
};

export const handleGetStories: RequestHandler<unknown, any[]> = (req, res) => {
  res.json(stories);
};
