import 'dotenv/config';
import { loadCommands, registerCommands } from './commandLoader.js';

const commands = await loadCommands();

await registerCommands(commands);