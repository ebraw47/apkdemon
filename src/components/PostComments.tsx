interface Comment {
  author: string;
  rating: number;
  date: string;
  body: string;
}

interface PostCommentsProps {
  comments: Comment[];
  version?: string;
}

function Stars({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-px" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < value;
        return (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className="h-3.5 w-3.5"
            fill={filled ? "#fbbc04" : "#5f6368"}
          >
            <path d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.24L10 13.77l-4.7 2.47.9-5.24-3.8-3.7 5.25-.76L10 1.5z" />
          </svg>
        );
      })}
    </span>
  );
}

export default function PostComments({ comments, version }: PostCommentsProps) {
  if (!comments.length) return null;

  return (
    <section className="mt-8 border-t border-border/80 pt-6" aria-label="Player reviews">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-white">Ratings & reviews</h2>
          <p className="mt-1 text-sm text-muted">
            Recent player comments for this guide
            {version ? (
              <>
                {" "}
                · <span className="text-accent-bright">Version {version}</span>
              </>
            ) : null}
          </p>
        </div>
      </div>

      <ul className="space-y-4">
        {comments.map((comment) => (
          <li
            key={`${comment.author}-${comment.date}`}
            className="rounded-xl border border-border bg-surface/80 px-4 py-4 sm:px-5"
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/20 text-sm font-bold text-accent-bright"
                aria-hidden
              >
                {comment.author.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="text-sm font-semibold text-white">{comment.author}</p>
                  <Stars value={comment.rating} />
                  <time className="text-xs text-muted" dateTime={comment.date}>
                    {new Date(comment.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-body">{comment.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
