# Who owns what

The frontend is complete. The backend files are empty on purpose: each member writes their own part,
on their own branch, and opens a Pull Request. Every empty file starts with a comment saying who owns it and what goes in it.

Issue numbers are the ones in `github-issues.md` (or the ones created by `scripts/setup-github.sh`).

## Member 1 - Team Lead / Setup + Core + Login
Issues 1-4
| Area | Files |
|---|---|
| GitHub management | `.github/` (workflow and PR template), `scripts/`, `README.md`, `.gitignore`, `TEAM_SPLIT.md` |
| Backend core | `Main.java`, `util/Json.java`, `util/TsvFile.java`, `repository/BaseRepository.java`, `server/ApiServer.java`, `server/StaticHandler.java`, `service/ApiException.java` |
| Backend login | `model/User.java`, `repository/UserRepository.java`, `service/AuthService.java`, `tests/AuthTests.java` |
| Shared files | `ApiHandler.java` (login check + auth routes + helpers), `JsonViews.java` (`user()`) |
| Frontend (login) | `fronted/login.html`, `fronted/css/login.css`, `fronted/js/login.js`, `fronted/js/session.js` |

## Member 2 - Backend: Books
Issues 5-7
| Area | Files |
|---|---|
| Backend | `model/Book.java`, `repository/BookRepository.java` |
| Shared files | `LibraryService.java` (books section), `ApiHandler.java` (`books()` routes), `JsonViews.java` (`book()`, `books()`), `ServiceTests.java` (book tests) |

## Member 3 - Backend: Members + Loans
Issues 8-10
| Area | Files |
|---|---|
| Backend | `model/Member.java`, `model/Loan.java`, `repository/MemberRepository.java`, `repository/LoanRepository.java` |
| Shared files | `LibraryService.java` (members, loans, stats, sample data), `ApiHandler.java` (`members()`, `loans()`, stats), `JsonViews.java` (`member()`, `loan()`, `stats()`), `ServiceTests.java` (loan tests) |

## Member 4 - Frontend: Books + Dashboard
Issues 11-13 (the frontend code is already written - understand it, run it, and improve it)
| Files |
|---|
| `fronted/index.html`, `fronted/js/app.js`, `fronted/js/api.js`, `fronted/js/books.js`, `fronted/js/dashboard.js` |

## Member 5 - Frontend: Members + Loans + CSS
Issues 14-16 (the frontend code is already written - understand it, run it, and improve it)
| Files |
|---|
| `fronted/js/members.js`, `fronted/js/loans.js`, `fronted/js/ui.js`, `fronted/css/style.css` |

## Shared files: how to avoid conflicts
`LibraryService.java`, `ApiHandler.java`, `JsonViews.java` and `ServiceTests.java` are edited by more than one person.
- Each person adds only their own methods, in their own section of the file.
- Work on your own branch, open a Pull Request, and pull `main` before you start a new task.
- Merge small Pull Requests often, so two people don't change the same lines at the same time.

## Note about GitHub Actions
The workflow compiles the backend and runs the tests. It will stay red until the backend files are written,
and turn green once the team finishes them.
