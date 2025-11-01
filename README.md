npm init -y

npm i fastify fastify-type-provider-zod @fastify/cors zod

npm i typescript @types/node tsx -D

npm i @fastify/swagger @fastify/swagger-ui

npx tsc --init

* tsconfig base git
```
https://github.com/tsconfig/bases?tab=readme-ov-file
```
``` node 22
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "_version": "22.0.0",

  "compilerOptions": {
    "lib": ["es2024", "ESNext.Array", "ESNext.Collection", "ESNext.Iterator"],
    "module": "nodenext",
    "target": "es2022",

    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "node16"
  }
}
```

"scripts": {
    "dev": "tsx src/server.ts"
}
