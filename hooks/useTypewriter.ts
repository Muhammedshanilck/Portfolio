import { useState, useEffect, useCallback } from "react";

const useTypewriter = (
  words: string[],
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseDuration = 1000
) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      const newText = currentWord.slice(0, text.length + 1);
      setText(newText);

      if (newText === currentWord) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      }
    } else {
      const newText = currentWord.slice(0, text.length - 1);
      setText(newText);

      if (newText === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }
  }, [text, wordIndex, isDeleting, words, pauseDuration]);

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(tick, speed);

    return () => clearTimeout(timer);
  }, [tick, isDeleting, typingSpeed, deletingSpeed]);

  return text;
};

export default useTypewriter;
