import fs from 'fs';
import path from 'path';
import inquirer from 'inquirer';

async function run() {
  // 1️⃣ Ask entity name
  const { entity } = await inquirer.prompt([
    {
      type: 'input',
      name: 'entity',
      message: 'Enter entity name:',
      validate: (input: string) =>
        input ? true : 'Entity name cannot be empty',
    },
  ]);

  const fields: string[] = [];

  // 2️⃣ Primary key setup
  const primaryKeyAnswers = await inquirer.prompt([
    {
      type: 'input',
      name: 'name',
      message: 'Primary key name:',
      default: 'id',
    },
    {
      type: 'list',
      name: 'type',
      message: 'Primary key type:',
      choices: ['Int', 'String'],
      default: 'Int',
    },
    {
      type: 'confirm',
      name: 'autoIncrement',
      message: 'Auto increment?',
      default: true,
      when: (answers) => answers.type === 'Int',
    },
  ]);

  let primaryKeyLine = `  ${primaryKeyAnswers.name} ${primaryKeyAnswers.type} @id`;

  if (primaryKeyAnswers.type === 'Int' && primaryKeyAnswers.autoIncrement) {
    primaryKeyLine += ' @default(autoincrement())';
  }

  if (primaryKeyAnswers.type === 'String') {
    primaryKeyLine += ' @default(uuid())';
  }

  fields.push(primaryKeyLine);

  // 3️⃣ Add attributes in loop
  while (true) {
    const { name } = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: "Field name (or type '/' to stop):",
      },
    ]);

    if (name === '/') break;

    if (!name) {
      console.log('Field name cannot be empty.');
      continue;
    }

    const fieldDetails = await inquirer.prompt([
      {
        type: 'list',
        name: 'type',
        message: 'Field type:',
        choices: ['String', 'Int', 'Boolean', 'DateTime', 'Float'],
      },
      {
        type: 'confirm',
        name: 'optional',
        message: 'Is optional?',
        default: false,
      },
      {
        type: 'confirm',
        name: 'unique',
        message: 'Is unique?',
        default: false,
      },
      {
        type: 'input',
        name: 'defaultValue',
        message: 'Default value (leave empty if none):',
      },
    ]);

    let line = `  ${name} ${fieldDetails.type}`;

    if (fieldDetails.optional) {
      line += '?';
    }

    if (fieldDetails.unique) {
      line += ' @unique';
    }

    if (fieldDetails.defaultValue) {
      if (fieldDetails.type === 'String') {
        line += ` @default("${fieldDetails.defaultValue}")`;
      } else {
        line += ` @default(${fieldDetails.defaultValue})`;
      }
    }

    fields.push(line);
  }

  // 4️⃣ Auto timestamps
  fields.push('  createdAt DateTime @default(now())');
  fields.push('  updatedAt DateTime @updatedAt');

  const model = `
model ${entity} {
${fields.join('\n')}
}
`;

  const schemaPath = path.join(process.cwd(), 'prisma/schema.prisma');

  if (!fs.existsSync(schemaPath)) {
    console.log('❌ prisma/schema.prisma not found.');
    process.exit(1);
  }

  const existingSchema = fs.readFileSync(schemaPath, 'utf-8');

  fs.writeFileSync(schemaPath, existingSchema + '\n' + model);

  console.log(`\n✅ ${entity} model generated successfully`);
}

run();
