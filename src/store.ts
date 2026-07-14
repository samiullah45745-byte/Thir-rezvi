import { create } from 'zustand';

interface Job {
  id: string;
  name: string;
  category: string;
  title: string;
  location: string;
  salary?: string;
  phone: string;
  whatsappGroup?: string;
  privacy: 'Public' | 'Private';
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
}

interface JobStore {
  jobs: Job[];
  fetchJobs: (category?: string) => Promise<void>;
  postJob: (job: Partial<Job>) => Promise<boolean>;
}

export const useJobStore = create<JobStore>((set) => ({
  jobs: [],
  fetchJobs: async (category) => {
    try {
      const url = category ? `/api/jobs?category=${encodeURIComponent(category)}` : '/api/jobs';
      const res = await fetch(url);
      const data = await res.json();
      set({ jobs: data });
    } catch (e) {
      console.error("Failed to fetch jobs", e);
    }
  },
  postJob: async (jobData) => {
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData),
      });
      const data = await res.json();
      return data.success;
    } catch (e) {
      console.error("Failed to post job", e);
      return false;
    }
  }
}));
