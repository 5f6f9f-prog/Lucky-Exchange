FROM node:22-alpine
WORKDIR /app
COPY --chown=node:node . .
RUN mkdir -p /app/data && chown node:node /app/data
ENV HOST=0.0.0.0 PORT=3000
EXPOSE 3000
CMD ["node", "--input-type=module", "-e", "import {chownSync,mkdirSync} from 'node:fs'; mkdirSync('/app/data',{recursive:true}); if(process.getuid()===0){chownSync('/app/data',1000,1000);process.setgid(1000);process.setuid(1000);} await import('./server.mjs')"]
