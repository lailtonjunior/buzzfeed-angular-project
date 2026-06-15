import { Injectable, signal, computed } from '@angular/core';
import { Quiz, Article, BUZZ_QUIZZES, BUZZ_ARTICLES, Comment } from '../data/buzz-data';

@Injectable({
  providedIn: 'root'
})
export class BuzzService {
  // Signals for state management
  private quizzesSignal = signal<Quiz[]>([]);
  private articlesSignal = signal<Article[]>([]);
  
  // Search query signal
  searchQuery = signal<string>('');

  constructor() {
    this.loadInitialData();
  }

  private loadInitialData() {
    // Load pre-configured articles
    const savedArticles = localStorage.getItem('buzz_articles');
    if (savedArticles) {
      this.articlesSignal.set(JSON.parse(savedArticles));
    } else {
      this.articlesSignal.set(BUZZ_ARTICLES);
      this.saveArticlesToStorage(BUZZ_ARTICLES);
    }

    // Load pre-configured quizzes + custom quizzes
    const customQuizzes = this.getCustomQuizzesFromStorage();
    this.quizzesSignal.set([...BUZZ_QUIZZES, ...customQuizzes]);
  }

  // --- Quiz Management ---
  
  getQuizzes() {
    return this.quizzesSignal;
  }

  getQuizById(id: string): Quiz | undefined {
    return this.quizzesSignal().find(q => q.id === id);
  }

  addCustomQuiz(quiz: Quiz) {
    const custom = this.getCustomQuizzesFromStorage();
    const updatedCustom = [quiz, ...custom];
    localStorage.setItem('buzz_custom_quizzes', JSON.stringify(updatedCustom));
    
    // Update local state
    this.quizzesSignal.set([...BUZZ_QUIZZES, ...updatedCustom]);
  }

  private getCustomQuizzesFromStorage(): Quiz[] {
    const saved = localStorage.getItem('buzz_custom_quizzes');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Quiz[];
        return parsed.map(q => ({ ...q, isCustom: true }));
      } catch (e) {
        console.error('Error parsing custom quizzes from localStorage', e);
        return [];
      }
    }
    return [];
  }

  // --- Article Management ---

  getArticles() {
    return this.articlesSignal;
  }

  getArticleById(id: string): Article | undefined {
    return this.articlesSignal().find(a => a.id === id);
  }

  // React to articles (LOL, OMFG, CUTE, etc.)
  addReaction(articleId: string, reaction: string) {
    this.articlesSignal.update(articles => 
      articles.map(article => {
        if (article.id === articleId) {
          const reactions = { ...article.reactions };
          reactions[reaction] = (reactions[reaction] || 0) + 1;
          const updated = { ...article, reactions };
          this.saveArticlesToStorage(articles.map(a => a.id === articleId ? updated : a));
          return updated;
        }
        return article;
      })
    );
  }

  // Vote in listicle inline poll
  voteInPoll(articleId: string, optionId: string) {
    this.articlesSignal.update(articles =>
      articles.map(article => {
        if (article.id === articleId && article.poll) {
          const updatedOptions = article.poll.options.map(opt => {
            if (opt.id === optionId) {
              return { ...opt, votes: opt.votes + 1 };
            }
            return opt;
          });
          const updated = {
            ...article,
            poll: { ...article.poll, options: updatedOptions }
          };
          this.saveArticlesToStorage(articles.map(a => a.id === articleId ? updated : a));
          return updated;
        }
        return article;
      })
    );
  }

  // Add comments to listicles
  addComment(articleId: string, author: string, content: string) {
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      author: author.trim() || 'Leitor do BuzzFeed',
      avatarUrl: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(author || 'Leitor')}`,
      content: content,
      createdAt: 'Agora mesmo',
      likes: 0
    };

    this.articlesSignal.update(articles =>
      articles.map(article => {
        if (article.id === articleId) {
          const updated = {
            ...article,
            comments: [newComment, ...article.comments]
          };
          this.saveArticlesToStorage(articles.map(a => a.id === articleId ? updated : a));
          return updated;
        }
        return article;
      })
    );
  }

  // Like comments
  likeComment(articleId: string, commentId: string) {
    this.articlesSignal.update(articles =>
      articles.map(article => {
        if (article.id === articleId) {
          const updatedComments = article.comments.map(c => {
            if (c.id === commentId) {
              return { ...c, likes: c.likes + 1 };
            }
            return c;
          });
          const updated = {
            ...article,
            comments: updatedComments
          };
          this.saveArticlesToStorage(articles.map(a => a.id === articleId ? updated : a));
          return updated;
        }
        return article;
      })
    );
  }

  private saveArticlesToStorage(articles: Article[]) {
    localStorage.setItem('buzz_articles', JSON.stringify(articles));
  }
}
