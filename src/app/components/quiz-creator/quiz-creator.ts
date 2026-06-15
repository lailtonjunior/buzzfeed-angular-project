import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BuzzService } from '../../services/buzz.service';
import { Quiz, Question, QuestionOption, QuizResult } from '../../data/buzz-data';

interface CreatorResult {
  title: string;
  description: string;
  imageUrl: string;
}

interface CreatorOption {
  optionText: string;
  imageUrl: string;
  resultIndex: number; // Index in results list
}

interface CreatorQuestion {
  questionText: string;
  options: CreatorOption[];
}

@Component({
  selector: 'app-quiz-creator',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './quiz-creator.html',
  styleUrl: './quiz-creator.css'
})
export class QuizCreatorComponent {
  private router = inject(Router);
  private buzzService = inject(BuzzService);

  // Form step tracking (1: Basic Info, 2: Results, 3: Questions)
  currentStep = signal<number>(1);
  String = String;

  // Form models
  quizTitle = '';
  quizDescription = '';
  quizImageUrl = 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&auto=format&fit=crop&q=80'; // Default placeholder
  quizCategory: 'quiz' | 'trending' | 'celeb' | 'life' = 'quiz';

  resultsList: CreatorResult[] = [
    { title: 'Resultado A', description: 'Descrição para o resultado A...', imageUrl: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&auto=format&fit=crop&q=80' },
    { title: 'Resultado B', description: 'Descrição para o resultado B...', imageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&auto=format&fit=crop&q=80' }
  ];

  questionsList: CreatorQuestion[] = [
    {
      questionText: 'Qual é o seu lugar favorito para relaxar?',
      options: [
        { optionText: 'Uma praia calma e ensolarada', imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop&q=80', resultIndex: 0 },
        { optionText: 'Uma cabana aconchegante nas montanhas', imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&auto=format&fit=crop&q=80', resultIndex: 1 }
      ]
    }
  ];

  nextStep() {
    if (this.currentStep() < 3) {
      this.currentStep.update(s => s + 1);
    }
  }

  prevStep() {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
    }
  }

  // --- Dynamic Results management ---
  addResult() {
    this.resultsList.push({
      title: `Resultado ${String.fromCharCode(65 + this.resultsList.length)}`,
      description: 'Escreva sobre quem tira esse resultado...',
      imageUrl: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&auto=format&fit=crop&q=80'
    });
  }

  removeResult(index: number) {
    if (this.resultsList.length > 2) {
      this.resultsList.splice(index, 1);
    } else {
      alert('Seu quiz precisa de pelo menos 2 resultados possíveis!');
    }
  }

  // --- Dynamic Questions management ---
  addQuestion() {
    this.questionsList.push({
      questionText: 'Nova pergunta do teste?',
      options: [
        { optionText: 'Opção 1', imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&auto=format&fit=crop&q=80', resultIndex: 0 },
        { optionText: 'Opção 2', imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80', resultIndex: 1 }
      ]
    });
  }

  removeQuestion(index: number) {
    if (this.questionsList.length > 1) {
      this.questionsList.splice(index, 1);
    } else {
      alert('Seu quiz precisa de pelo menos 1 pergunta!');
    }
  }

  // Add options inside questions
  addOption(questionIndex: number) {
    const question = this.questionsList[questionIndex];
    if (question.options.length < 4) {
      question.options.push({
        optionText: `Opção ${question.options.length + 1}`,
        imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&auto=format&fit=crop&q=80',
        resultIndex: 0
      });
    } else {
      alert('No máximo 4 opções por pergunta!');
    }
  }

  removeOption(questionIndex: number, optionIndex: number) {
    const question = this.questionsList[questionIndex];
    if (question.options.length > 2) {
      question.options.splice(optionIndex, 1);
    } else {
      alert('Cada pergunta precisa de pelo menos 2 opções!');
    }
  }

  // Save the full Quiz
  saveQuiz() {
    if (!this.quizTitle.trim()) {
      alert('O título do quiz é obrigatório!');
      return;
    }

    // Map creator state to Quiz schema
    const formattedQuestions: Question[] = this.questionsList.map((q, qIdx) => {
      const options: QuestionOption[] = q.options.map(o => {
        const matchingResult = this.resultsList[o.resultIndex];
        return {
          optionText: o.optionText,
          imageUrl: o.imageUrl || 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&auto=format&fit=crop&q=80',
          resultName: matchingResult ? matchingResult.title : this.resultsList[0].title
        };
      });

      return {
        id: `q-${qIdx}-${Date.now()}`,
        questionText: q.questionText,
        options: options
      };
    });

    const formattedResults: QuizResult[] = this.resultsList.map(r => ({
      title: r.title,
      description: r.description,
      imageUrl: r.imageUrl || 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&auto=format&fit=crop&q=80'
    }));

    const newQuiz: Quiz = {
      id: `quiz-custom-${Date.now()}`,
      title: this.quizTitle,
      description: this.quizDescription,
      imageUrl: this.quizImageUrl || 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&auto=format&fit=crop&q=80',
      category: this.quizCategory,
      type: 'personality',
      author: 'Criador Anônimo',
      createdAt: 'Hoje',
      questions: formattedQuestions,
      results: formattedResults,
      isCustom: true
    };

    this.buzzService.addCustomQuiz(newQuiz);
    alert('Parabéns! Seu quiz personalizado foi criado e adicionado ao Feed. ⚡');
    this.router.navigate(['/']);
  }
}
