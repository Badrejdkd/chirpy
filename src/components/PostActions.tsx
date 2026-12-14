import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
}

// Les boutons ne font rien pour l'instant : ils deviendront cliquables au jour 2.
export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button" className="post-actions__button post-actions__button--like" aria-label={`J'aime (${likes})`}>
        <svg className="post-actions__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" />
        </svg>
        {likes}
      </button>
      <button type="button" className="post-actions__button" aria-label={`Commentaires (${comments})`}>
        <svg className="post-actions__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5.5h16v10.5H9.5L5 19.5V16H4z" />
        </svg>
        {comments}
      </button>
    </footer>
  );
}
