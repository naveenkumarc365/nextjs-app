import { getEntries } from "../lib/guestbook"
import { GuestbookForm } from "../ui/GuestbookForm"
import { deleteEntry } from "./action"

export default function Home() {
    const entries = getEntries()
    return (
        <main className="wrap">
            <h1 className="hero">Sign the guestbook</h1>
            <p className="lead">Leave a note for everyone who stops by Hearth.</p>

            <GuestbookForm />

            <ul className="entries">
                {entries.map((entry) => (
                    <li key={entry.id} className="entry">
                        <div className="entry-head">
                            <p className="entry-name">{entry.name}</p>
                            <form className="delete-form" action={deleteEntry}>
                                <input type="hidden" name="id" value={entry.id} />
                                <button className="delete-btn" type="submit" aria-label="Delete this note">
                                    &times;
                                </button>
                            </form>
                        </div>
                        <p className="entry-msg">{entry.message}</p>
                    </li>
                ))}
            </ul>
        </main>
    )
}
