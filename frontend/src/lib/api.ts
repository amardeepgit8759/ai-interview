// Mock Data Fallbacks
const MOCK_QUESTIONS: Record<string, string> = {
  DSA: "Can you explain how the Two Pointers technique works and give an example of a problem where it would be the optimal approach?",
  HR: "Tell me about a time you had a disagreement with a team member. How did you handle it, and what was the outcome?",
  DBMS: "What is the difference between a clustered and a non-clustered index in SQL? How would you choose which one to use?",
  OS: "Can you describe what a race condition is and mention a few ways to prevent it in a multi-threaded application?",
};

const MOCK_EVALUATION = {
  score: 8, // Out of 10
  strengths: [
    "You identified the core concept correctly.",
    "Good use of professional terminology.",
    "Clear and structured explanation."
  ],
  weaknesses: [
    "Lacked a specific real-world example.",
    "Could have gone deeper into the edge cases.",
  ],
  improvedAnswer: "A race condition occurs when two or more threads can access shared data and they try to change it at the same time. Because the thread scheduling algorithm can swap between threads at any time, you don't know the order in which the threads will attempt to access the shared data. Therefore, the result of the change in data is dependent on the thread scheduling algorithm.\n\nTo prevent this, we use synchronization tools like Mutexes (Mutual Exclusions), Semaphores, or Locks. For instance, putting a lock around the critical section of code ensures that only one thread can access the shared memory at a given time."
};

/**
 * Fetch an interview question based on the selected topic.
 */
export const getQuestion = async (topic: string): Promise<string> => {
  try {
    const response = await fetch(`http://localhost:8000/question?type=${topic}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data.question;
  } catch (error) {
    console.error("Error fetching question:", error);
    // Fallback to mock on network failure
    return MOCK_QUESTIONS[topic] || "Are you ready to begin your mock interview?";
  }
};

/**
 * Evaluate the candidate's answer and return constructive feedback.
 */
export const evaluateAnswer = async (question: string, answer: string) => {
  try {
    const response = await fetch('http://localhost:8000/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, answer }),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return await response.json();
  } catch (error) {
    console.error("Error evaluating answer:", error);
    throw error;
  }
};
