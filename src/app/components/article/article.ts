import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BuzzService } from '../../services/buzz.service';
import { Article, Comment } from '../../data/buzz-data';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './article.html',
  styleUrl: './article.css'
})
export class ArticleComponent {
  private route = inject(ActivatedRoute);
  private buzzService = inject(BuzzService);

  // Active article state
  articleId = signal<string>('');
  article = computed<Article | undefined>(() => {
    return this.buzzService.getArticleById(this.articleId());
  });

  // Comments form model
  commentAuthor = '';
  commentText = '';

  // Local state for checking if user already voted in this article's poll
  hasVoted = signal<boolean>(false);

  constructor() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.articleId.set(id);
      
      // Check if user already voted in this poll
      if (typeof window !== 'undefined') {
        const votedPolls = JSON.parse(localStorage.getItem('buzz_voted_polls') || '[]');
        this.hasVoted.set(votedPolls.includes(id));
      }
    });
  }

  // Calculate total votes in active poll
  totalVotes = computed(() => {
    const art = this.article();
    if (!art || !art.poll) return 0;
    return art.poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  });

  // Helper to calculate percentage votes for option
  getOptionPercent(votes: number): number {
    const total = this.totalVotes();
    if (total === 0) return 0;
    return Math.round((votes / total) * 100);
  }

  submitVote(optionId: string) {
    if (this.hasVoted()) return;

    this.buzzService.voteInPoll(this.articleId(), optionId);
    
    // Save voting state in localStorage
    if (typeof window !== 'undefined') {
      const votedPolls = JSON.parse(localStorage.getItem('buzz_voted_polls') || '[]');
      votedPolls.push(this.articleId());
      localStorage.setItem('buzz_voted_polls', JSON.stringify(votedPolls));
    }
    this.hasVoted.set(true);
  }

  react(reactionKey: string) {
    this.buzzService.addReaction(this.articleId(), reactionKey);
  }

  submitComment() {
    if (!this.commentText.trim()) {
      alert('Escreva uma mensagem para comentar!');
      return;
    }

    this.buzzService.addComment(this.articleId(), this.commentAuthor, this.commentText);
    
    // Reset form
    this.commentText = '';
  }

  likeComment(commentId: string) {
    this.buzzService.likeComment(this.articleId(), commentId);
  }
}
