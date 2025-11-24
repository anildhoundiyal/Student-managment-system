## Notes, limitations & suggestions


- `randomuser.me` is used as a student-like API. Interns can swap it for other public user APIs listed in the assignment.
- `randomuser.me` does not support single-record fetch by uuid in a stable way, so `StudentDetails` fetches a batch and finds the ID. In production you'd use an API that supports fetching by ID.
- The Redux favorites slice stores minimal student objects; you can extend fields as needed.
- Add form validation, search, filters (country/age), pagination, or localStorage persistence for extra credit.