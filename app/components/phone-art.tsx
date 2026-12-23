import { Glyph } from "@/app/components/glyph";
import { Screen } from "@/app/components/screen";

type Note = { icon: string; small: string; bold: string };

/** Hero illustration for the app: its real screen, with two notes beside it. */
export function PhoneArt({
  image,
  alt,
  notes,
}: {
  image: string;
  alt: string;
  notes: [Note, Note];
}) {
  return (
    <div className="art art-phone">
      <Screen src={image} alt={alt} eager />
      {notes.map((note, i) => (
        <div
          key={note.bold}
          className={`float ${i ? "note-right" : "note-left"}`}
          aria-hidden="true"
        >
          <div className="chip-card">
            <i>
              <Glyph name={note.icon} size={18} />
            </i>
            <p>
              <span>{note.small}</span>
              <b>{note.bold}</b>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
