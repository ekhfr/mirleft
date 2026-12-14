#!/bin/bash
cd ../..
pnpm rebuild @prisma/engines
cd apps/api
npx prisma generate