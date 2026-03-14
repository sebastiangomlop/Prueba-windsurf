// API client for fetching posts from the Bun server

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  type: 'project';
}

export interface Talk {
  id: number;
  title: string;
  description: string;
  summary: string;
  image: string;
  event: string;
  duration: string;
  type: 'talk';
}

export type Post = Project | Talk;

export interface ApiResponse {
  success: boolean;
  data: Post[];
  total: number;
}

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-production-domain.com' 
  : 'http://localhost:3001';

export async function fetchPosts(): Promise<Post[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // Add cache control for better performance
      cache: 'no-store', // For dynamic data, use 'force-cache' for static data
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse = await response.json();
    
    if (!result.success) {
      throw new Error('API returned unsuccessful response');
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    // Return empty array as fallback
    return [];
  }
}

export async function fetchProjects(): Promise<Project[]> {
  const posts = await fetchPosts();
  return posts.filter((post): post is Project => post.type === 'project');
}

export async function fetchTalks(): Promise<Talk[]> {
  const posts = await fetchPosts();
  return posts.filter((post): post is Talk => post.type === 'talk');
}
