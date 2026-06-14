// GIIT Portal - Real Data Store (localStorage backed)

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'tutor' | 'admin';
  phone?: string;
  program?: string;
  avatar?: string;
}

export interface Application {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  program: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

export interface Course {
  id: number;
  title: string;
  progress: number;
  currentLesson: string;
  type: string;
  modules: string;
  enrolled?: boolean;
}

export interface LiveClass {
  id: number;
  title: string;
  instructor: string;
  time: string;
  students: number;
  status: 'scheduled' | 'live' | 'ended';
  room?: string;
}

export interface Assessment {
  id: number;
  title: string;
  course: string;
  due: string;
  status: 'pending' | 'submitted' | 'graded';
  grade?: string;
}

export interface Post {
  id: number;
  author: string;
  content: string;
  time: string;
  likes: number;
  comments: number;
  image?: string;
}

export interface Message {
  id: number;
  from: string;
  text: string;
  time: string;
  chatId: string;
}

// Initialize default data
const initData = () => {
  if (typeof window === 'undefined') return;

  // Users
  if (!localStorage.getItem('giit_users')) {
    localStorage.setItem('giit_users', JSON.stringify([
      { id: 'admin1', name: 'Admin Director', email: 'admin@giit.ac.ug', role: 'admin' },
      { id: 'tutor1', name: 'Dr. Sarah Jenkins', email: 'sarah.jenkins@giit.ac.ug', role: 'tutor' },
    ]));
  }

  // Applications
  if (!localStorage.getItem('giit_applications')) {
    localStorage.setItem('giit_applications', JSON.stringify([]));
  }

  // Enrolled Courses
  if (!localStorage.getItem('giit_courses')) {
    localStorage.setItem('giit_courses', JSON.stringify([
      { id: 1, title: "Information Technology", progress: 68, currentLesson: "Advanced Database Management", type: "DIPLOMA", modules: "4 of 12" },
      { id: 2, title: "Software Engineering", progress: 12, currentLesson: "Introduction to Algorithm Complexity", type: "CERTIFICATE", modules: "1 of 8" },
    ]));
  }

  // Live Classes
  if (!localStorage.getItem('giit_live_classes')) {
    localStorage.setItem('giit_live_classes', JSON.stringify([
      { id: 1, title: "Advanced Cloud Architecture", instructor: "Dr. Sarah Jenkins", time: "11:30 AM", students: 42, status: "live", room: "Virtual Room 402-A" },
      { id: 2, title: "Database Management Lab", instructor: "Prof. James Kato", time: "2:00 PM", students: 31, status: "scheduled" },
    ]));
  }

  // Assessments
  if (!localStorage.getItem('giit_assessments')) {
    localStorage.setItem('giit_assessments', JSON.stringify([
      { id: 1, title: "Network Infrastructure Case Study", course: "Computing & IT", due: "Today", status: "pending" },
      { id: 2, title: "Advanced Financial Modelling", course: "Business Management", due: "Oct 18", status: "submitted" },
    ]));
  }

  // Posts
  if (!localStorage.getItem('giit_posts')) {
    localStorage.setItem('giit_posts', JSON.stringify([
      { id: 1, author: "Kofi Mensah", content: "Late night jamming sessions at the GIIT Media Lab!", time: "2 hours ago", likes: 248, comments: 42 },
    ]));
  }

  // Messages
  if (!localStorage.getItem('giit_messages')) {
    localStorage.setItem('giit_messages', JSON.stringify([
      { id: 1, from: "Dr. Sarah", text: "Remember to submit your project proposal by Friday.", time: "09:12", chatId: "CS101" },
    ]));
  }
};

initData();

// Helper functions
export const getData = (key: string) => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(`giit_${key}`);
  return data ? JSON.parse(data) : [];
};

export const setData = (key: string, value: any) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`giit_${key}`, JSON.stringify(value));
};

// Auth
export const loginUser = (email: string, role: string) => {
  const users = getData('users');
  let user = users.find((u: User) => u.email === email);
  
  if (!user) {
    user = {
      id: 'user_' + Date.now(),
      name: email.split('@')[0],
      email,
      role: role as any
    };
    users.push(user);
    setData('users', users);
  }
  
  localStorage.setItem('giit_current_user', JSON.stringify(user));
  return user;
};

export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem('giit_current_user');
  return data ? JSON.parse(data) : null;
};

export const logout = () => {
  localStorage.removeItem('giit_current_user');
};

// Applications
export const submitApplication = (app: Omit<Application, 'id' | 'status' | 'date'>) => {
  const apps = getData('applications');
  const newApp: Application = {
    ...app,
    id: 'app_' + Date.now(),
    status: 'pending',
    date: new Date().toISOString()
  };
  apps.push(newApp);
  setData('applications', apps);
  return newApp;
};

export const getApplications = () => getData('applications');

export const updateApplication = (id: string, status: 'approved' | 'rejected') => {
  const apps = getData('applications');
  const idx = apps.findIndex((a: Application) => a.id === id);
  if (idx !== -1) {
    apps[idx].status = status;
    setData('applications', apps);
    
    // If approved, create student user
    if (status === 'approved') {
      const users = getData('users');
      const app = apps[idx];
      const newUser: User = {
        id: 'stu_' + Date.now(),
        name: app.fullName,
        email: app.email,
        role: 'student',
        phone: app.phone,
        program: app.program
      };
      users.push(newUser);
      setData('users', users);
    }
  }
};

// Courses
export const getCourses = () => getData('courses');

export const enrollInCourse = (courseId: number) => {
  const courses = getData('courses');
  const course = courses.find((c: any) => c.id === courseId);
  if (course) course.enrolled = true;
  setData('courses', courses);
};

// Live Classes
export const getLiveClasses = () => getData('live_classes');

export const startLiveClass = (id: number) => {
  const classes = getData('live_classes');
  const cls = classes.find((c: any) => c.id === id);
  if (cls) cls.status = 'live';
  setData('live_classes', classes);
  return cls;
};

// Assessments
export const getAssessments = () => getData('assessments');

export const submitAssessment = (id: number) => {
  const assessments = getData('assessments');
  const assessment = assessments.find((a: any) => a.id === id);
  if (assessment) assessment.status = 'submitted';
  setData('assessments', assessments);
};

// Posts & Feeds
export const getPosts = () => getData('posts');

export const createPost = (content: string) => {
  const posts = getData('posts');
  const user = getCurrentUser();
  const newPost: Post = {
    id: Date.now(),
    author: user?.name || 'Anonymous',
    content,
    time: 'Just now',
    likes: 0,
    comments: 0
  };
  posts.unshift(newPost);
  setData('posts', posts);
  return newPost;
};

export const likePost = (id: number) => {
  const posts = getData('posts');
  const post = posts.find((p: any) => p.id === id);
  if (post) post.likes++;
  setData('posts', posts);
};

// Messages
export const getMessages = (chatId: string) => {
  return getData('messages').filter((m: Message) => m.chatId === chatId);
};

export const sendMessage = (chatId: string, text: string) => {
  const messages = getData('messages');
  const user = getCurrentUser();
  const newMsg: Message = {
    id: Date.now(),
    from: user?.name || 'You',
    text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    chatId
  };
  messages.push(newMsg);
  setData('messages', messages);
  return newMsg;
};
