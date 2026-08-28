export const command = {
    name: 'ping',
    description: 'Replies with Pong!',
    type: 1,
};

export async function execute(req, res) {
    return res.send({
        type: 4,
        data: {
            content: 'Pong!'
        }
    });
}