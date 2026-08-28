export const command = {
    name: 'boop',
    description: 'Replies with Boop!',
    type: 1,
};

export async function execute(req, res) {
    return res.send({
        type: 4,
        data: {
            content: 'Boop!'
        }
    });
}