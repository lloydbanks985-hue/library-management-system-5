# Setup
1. Copy `api/src/borrow-requests` and `api/src/bookings` into your repo.
2. Append `api/prisma/schema.additions.prisma` to `api/prisma/schema.prisma`, add the back-relations
   (User: borrowRequests, bookings; Book: borrowRequests), then:
   `npx prisma migrate dev --name add_borrow_and_bookings`
3. Add BorrowRequestsModule and BookingsModule to app.module.ts imports.
4. Enable `ValidationPipe({ transform: true })` in main.ts.
5. Fix the lines marked `// adapt` (Prisma service/module paths, auth guards, reading-list model).
6. `npx jest fine-calculator`
