export const command = {
    name: 'pong',
    description: 'Replies with Ping!',
    type: 1,
};

export async function execute(req, res) {
    return res.send({
        type: 4,
        data: {
            content: 'Ping!'
        }
    });
}