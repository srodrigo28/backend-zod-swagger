import { FastifyInstance } from "fastify";
import z from "zod";

export async function routes(app: FastifyInstance){
    app.get('/users', () => {
        return [
            { id: 1, name: 'John Doe' },
            { id: 2, name: 'Jane Smith' },
            { id: 3, name: 'Mayke Smith' },
        ];
    })

    app.post('/users', {
        schema: {
            body: z.object({
                name: z.string().min(5)
            }),
        }
    }, () => {
        return{}
    })
}