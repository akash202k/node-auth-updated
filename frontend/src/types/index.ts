export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: User;
  };
  error?: string;
}

export interface NotesResponse {
  success: boolean;
  message: string;
  data?: {
    notes: Note[];
  };
  error?: string;
}

export interface NoteResponse {
  success: boolean;
  message: string;
  data?: {
    note: Note;
  };
  error?: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
