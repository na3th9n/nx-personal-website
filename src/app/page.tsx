import { PhotoSlideshow } from "@/components/PhotoSlideshow";
import { content, photos } from "@/lib/content";
import { Inline } from "@/lib/inline";

const { site, labels } = content;

export default function AboutPage() {
  const hasPhotos = photos.length > 0;
  return (
    <div className="about-wrap">
      <div className={hasPhotos ? "about" : "about no-photos"}>
        <header className="hero-head">
          <h1 className="name">{site.name}</h1>
          <p className="subtitle">
            <Inline text={site.subtitle} />
          </p>
        </header>

        <ul className="intro">
          {content.intro.map((line, i) => (
            <li key={i}>
              <Inline text={line} />
            </li>
          ))}
          <li>
            {labels.email_prefix} <a href={`mailto:${content.email}`}>{content.email}</a>.
            {content.email_note ? (
              <>
                {" "}
                <Inline text={content.email_note} />
              </>
            ) : null}
          </li>
        </ul>

        {hasPhotos && (
          <PhotoSlideshow
            photos={photos}
            labels={{
              photos: labels.photos,
              previous: labels.previous_photo,
              next: labels.next_photo,
              position: labels.photo_position,
            }}
          />
        )}

      </div>
    </div>
  );
}
