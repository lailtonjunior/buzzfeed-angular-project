import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BuzzService } from '../../services/buzz.service';
import { Quiz, Question, QuestionOption, QuizResult } from '../../data/buzz-data';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css'
})
export class QuizComponent {
  private route = inject(ActivatedRoute);
  private buzzService = inject(BuzzService);

  // Quiz state signals
  quiz = signal<Quiz | undefined>(undefined);
  currentQuestionIndex = signal<number>(0);
  selectedOption = signal<QuestionOption | null>(null);
  quizFinished = signal<boolean>(false);
  finalResult = signal<QuizResult | null>(null);
  
  // Scoring storage
  private personalityVotes = new Map<string, number>();
  private correctAnswersCount = 0;

  constructor() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      const foundQuiz = this.buzzService.getQuizById(id);
      if (foundQuiz) {
        this.resetQuizState();
        this.quiz.set(foundQuiz);
      }
    });
  }

  // Calculate percentage of progress
  progressPercent = computed(() => {
    const q = this.quiz();
    if (!q) return 0;
    return Math.round((this.currentQuestionIndex() / q.questions.length) * 100);
  });

  resetQuizState() {
    this.currentQuestionIndex.set(0);
    this.selectedOption.set(null);
    this.quizFinished.set(false);
    this.finalResult.set(null);
    this.personalityVotes.clear();
    this.correctAnswersCount = 0;
  }

  selectOption(option: QuestionOption) {
    if (this.selectedOption()) return; // Prevent double clicking
    
    this.selectedOption.set(option);

    // Track scoring based on type
    const q = this.quiz();
    if (q?.type === 'personality' && option.resultName) {
      const currentVal = this.personalityVotes.get(option.resultName) || 0;
      this.personalityVotes.set(option.resultName, currentVal + 1);
    } else if (q?.type === 'trivia' && option.isCorrect) {
      this.correctAnswersCount++;
    }

    // Wait a brief moment to show selection feedback before going next
    setTimeout(() => {
      this.nextQuestion();
    }, 700);
  }

  private nextQuestion() {
    const q = this.quiz();
    if (!q) return;

    this.selectedOption.set(null);
    const nextIdx = this.currentQuestionIndex() + 1;

    if (nextIdx < q.questions.length) {
      this.currentQuestionIndex.set(nextIdx);
    } else {
      this.finishQuiz();
    }
  }

  private finishQuiz() {
    const q = this.quiz();
    if (!q) return;

    this.quizFinished.set(true);
    let result: QuizResult;

    if (q.type === 'personality') {
      // Find personality result with max votes
      let maxVotes = -1;
      let winnerName = '';
      
      this.personalityVotes.forEach((votes, name) => {
        if (votes > maxVotes) {
          maxVotes = votes;
          winnerName = name;
        }
      });

      // Find result matches winnerName
      result = q.results.find(r => r.title === winnerName) || q.results[0];
    } else {
      // Calculate correct score for trivia
      const percentage = (this.correctAnswersCount / q.questions.length) * 100;
      
      if (percentage >= 80) {
        result = q.results[0]; // High Score
      } else if (percentage >= 40) {
        result = q.results[1] || q.results[0]; // Mid Score
      } else {
        result = q.results[2] || q.results[1] || q.results[0]; // Low Score
      }
      
      // Inject correct score in result title/desc
      result = {
        ...result,
        title: `${result.title} (${this.correctAnswersCount}/${q.questions.length} Acertos)`
      };
    }

    this.finalResult.set(result);
    this.triggerConfetti();
  }

  async triggerConfetti() {
    try {
      const { default: confetti } = await import('canvas-confetti');
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.warn('Canvas-confetti loading failed', e);
    }
  }

  shareResult() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Link do quiz copiado! Compartilhe com seus amigos. 🎉');
    }
  }
}
