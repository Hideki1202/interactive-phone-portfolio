import { Arrow, Box, Cylinder, Diagram, Group, Step } from './primitives';

/*
 * Diagramas do Kronos, desenhados a partir do código dos repositórios públicos da organização
 * Systems-Kronos. Azul = partes com commits meus; cinza = trabalho da equipe.
 */

export function KronosContextDiagram() {
  return (
    <Diagram
      id="kronos-context"
      height={560}
      title="Kronos system context: two Spring APIs split by business context, plus automation"
      caption={
        <>
          <strong>Contexts.</strong> The SQL API owns people and tasks (users, skills, sectors, companies, task
          assignments and reports). The NoSQL API owns the calendar and notifications. The Android app calls both,
          and the chatbot is a separate service. Automation runs outside the request path: a reallocation API reacts
          to the calendar every morning, and an RPA keeps two PostgreSQL databases in sync.
          <br />
          <strong>My commits.</strong> SQL API: task-user and task-skill CRUD, report and log DTOs, exception
          handling, JWT security and Swagger docs. NoSQL API: calendar CRUD, the attendance field, and the Redis
          notification classes. Android app: 119 of its 243 commits. Grey boxes are team work.
        </>
      }
    >
      <Group x={20} y={20} w={300} h={250} label="SQL context · people & tasks" />
      <Box x={45} y={60} w={250} h={66} title="SQL API" sub={['Spring Boot · JWT · Swagger']} mine />
      <Cylinder
        x={45}
        y={165}
        w={250}
        h={86}
        title="PostgreSQL · kronos"
        sub={['users, tasks, skills, sectors', 'fn_busca_substituto · sp_realoca_tarefa']}
      />
      <Arrow id="kronos-context" d="M170,126 L170,165" lx={180} ly={150} label={['SQL']} />

      <Group x={640} y={20} w={300} h={250} label="NoSQL context · calendar & alerts" />
      <Box x={665} y={60} w={250} h={66} title="NoSQL API" sub={['Spring Boot · MongoDB · Redis']} mine />
      <Cylinder x={665} y={150} w={120} h={80} title="MongoDB" sub={['calendario', 'reports']} />
      <Box x={805} y={150} w={110} h={80} title="Redis" sub={['notification', 'keys · TTL']} />
      <Arrow id="kronos-context" d="M700,126 L700,150" lx={708} ly={144} label={['CRUD']} />
      <Arrow id="kronos-context" d="M860,126 L860,150" lx={868} ly={144} label={['notifications']} />

      <Box x={360} y={60} w={240} h={66} title="Android app" sub={['Java · Retrofit · LiveData']} mine />
      <Arrow id="kronos-context" d="M360,93 L295,93" lx={328} ly={84} anchor="middle" label={['tasks']} />
      <Arrow id="kronos-context" d="M600,93 L665,93" lx={632} ly={84} anchor="middle" label={['calendar']} />
      <Box x={360} y={190} w={240} h={56} title="Chatbot API" sub={['Python · answers app questions']} />
      <Arrow id="kronos-context" d="M480,126 L480,190" lx={492} ly={164} label={['questions']} />
      <Box x={360} y={262} w={240} h={50} title="Cloudinary" sub={['image uploads · external']} />

      <Group x={20} y={330} w={920} h={200} label="Automation · outside the request path" align="end" />
      <Box
        x={45}
        y={380}
        w={260}
        h={76}
        title="Reallocation API"
        sub={['FastAPI · triggered by cron', 'reads SQL, writes Mongo + Redis']}
      />
      <Box
        x={350}
        y={380}
        w={260}
        h={76}
        title="GitHub Actions"
        sub={['daily 06:00 UTC → reallocation', 'hourly → CDC sync']}
      />
      <Box x={655} y={380} w={260} h={76} title="RPA · rpa-banco" sub={['CDC between two Postgres DBs', 'six sync rules']} />
      <Arrow id="kronos-context" d="M350,418 L305,418" lx={327} ly={410} anchor="middle" label={[]} />
      <Arrow id="kronos-context" d="M610,418 L655,418" lx={632} ly={410} anchor="middle" label={[]} />
      <Arrow id="kronos-context" d="M150,380 L150,251" lx={160} ly={300} label={['SQL functions']} />
    </Diagram>
  );
}

export function KronosReallocationDiagram() {
  const lanes = [
    { cx: 100, label: 'GitHub Actions' },
    { cx: 300, label: 'Reallocation API' },
    { cx: 470, label: 'MongoDB' },
    { cx: 670, label: 'PostgreSQL' },
    { cx: 860, label: 'Redis' },
  ];
  const H = 630;

  // Cada mensagem: origem/destino (cx), altura, rótulo em uma ou duas linhas.
  const dailyMessages = [
    { n: 1, from: 100, to: 300, y: 112, lines: ['POST /processar-ausencias-agendadas', '06:00 UTC, every day'] },
    { n: 2, from: 300, to: 470, y: 162, lines: ['find calendario: bPresenca = false', 'and dEvento = today'] },
    { n: 3, from: 300, to: 670, y: 212, lines: ['SELECT fn_busca_substituto(user)', 'JOIN TarefaUsuario'] },
    { n: 4, from: 300, to: 670, y: 262, lines: ['CALL sp_realoca_tarefa(substitute,', 'task, original), once per task'] },
    { n: 5, from: 300, to: 860, y: 312, lines: ['HSET usuario:{sub}:notificacao:{n}', 'EXPIRE 7 days'] },
    { n: 6, from: 300, to: 470, y: 362, lines: ['insert_many relatorios_realocacao'] },
  ];
  const nextMorning = [
    { n: 7, from: 100, to: 300, y: 445, lines: ['POST /devolucao-tarefas'] },
    { n: 8, from: 300, to: 470, y: 495, lines: ['aggregate: absent yesterday,', 'present today, no absence today'] },
    { n: 9, from: 300, to: 670, y: 545, lines: ['UPDATE TarefaUsuario', 'SET atuante = nCdUsuarioOriginal'] },
    { n: 10, from: 300, to: 860, y: 595, lines: ['HSET notification for the returning user', '+ report to relatorios_realocacao'] },
  ];

  const messages = [...dailyMessages, ...nextMorning];

  return (
    <Diagram
      id="kronos-realloc"
      height={H}
      title="Sequence of the daily reallocation and the next-morning return of tasks"
      caption={
        <>
          <strong>Daily reallocation.</strong> At 06:00 UTC a GitHub Actions cron calls the reallocation API. It finds
          today's absences in MongoDB, asks PostgreSQL for a substitute for every pending task, reassigns each task
          with a stored procedure, and leaves a notification in Redis for the substitute (7-day TTL). Each run also
          stores a report in MongoDB.
          <br />
          <strong>Return.</strong> The next morning, people who were absent yesterday and are present today get their
          tasks back, and they receive a notification. Reruns are safe: once a task is reassigned it no longer belongs
          to the absent user, so the next query skips it.
        </>
      }
    >
      {lanes.map((l) => (
        <g key={l.label}>
          <Box x={l.cx - 75} y={16} w={150} h={40} title={l.label} />
          <line className="dg-life" x1={l.cx} y1={56} x2={l.cx} y2={H - 12} />
        </g>
      ))}

      <rect className="dg-band" x={20} y={395} width={920} height={26} rx={13} />
      <text className="dg-band-label" x={480} y={413} textAnchor="middle">
        Next morning · users back from absence
      </text>

      {messages.map((m) => {
        const dir = m.to > m.from ? 1 : -1;
        const mid = (m.from + m.to) / 2;
        return (
          <g key={m.n}>
            <Arrow id="kronos-realloc" d={`M${m.from},${m.y} L${m.to},${m.y}`} lx={mid} ly={m.y - 22} anchor="middle" label={m.lines} />
            <Step x={m.from + dir * 22} y={m.y} n={m.n} />
          </g>
        );
      })}
    </Diagram>
  );
}

export function KronosSubstituteDiagram() {
  return (
    <Diagram
      id="kronos-substitute"
      height={330}
      title="How the substitute for a reallocated task is chosen"
      caption={
        <>
          <strong>Substitute ranking.</strong> The whole decision runs inside PostgreSQL, in one query per absent user:
          the function <code>fn_busca_substituto</code> filters the candidates, ranks them with window functions
          (<code>ROW_NUMBER() OVER (PARTITION BY task ...)</code>) and returns the rank-1 candidate for each task. The
          task priority comes from <code>fn_calcula_prioridade_tarefa</code>: above 4.5 the most skilled substitute
          wins; at or below 4.5, the one with the fewest open tasks wins. A task with no candidate stays with the
          absent user, and that user is notified.
        </>
      }
    >
      <Box x={20} y={100} w={200} h={130} title="Pending task" sub={['one task of an absent user', 'skill and priority from', 'fn_calcula_prioridade_tarefa']} />
      <Arrow id="kronos-substitute" d="M220,165 L250,165" lx={235} ly={155} anchor="middle" label={[]} />
      <Box
        x={250}
        y={50}
        w={290}
        h={230}
        title="1 · Filter candidates"
        sub={[
          'active users only (bAtivo)',
          'same company as the absent user',
          "holds the task's skill (HabilidadeUsuario)",
          'never the absent user',
          'manager tasks → manager substitute',
        ]}
      />
      <Arrow id="kronos-substitute" d="M540,165 L570,165" lx={555} ly={155} anchor="middle" label={[]} />
      <Box
        x={570}
        y={50}
        w={200}
        h={230}
        title="2 · Rank"
        sub={['1. same sector first', '2. priority > 4.5:', '   highest skill priority', '3. otherwise:', '   fewest open tasks']}
      />
      <Arrow id="kronos-substitute" d="M770,115 L800,115" lx={785} ly={105} anchor="middle" label={[]} />
      <Box x={800} y={50} w={140} h={110} title="3 · Reassign" sub={['rank 1 only', 'sp_realoca_tarefa']} />
      <Box x={800} y={190} w={140} h={90} title="No candidate" sub={['task stays', 'user notified']} external />
    </Diagram>
  );
}

export function KronosSyncDiagram() {
  return (
    <Diagram
      id="kronos-sync"
      height={360}
      title="CDC sync between the legacy and the new-schema PostgreSQL databases"
      caption={
        <>
          <strong>Two-way sync.</strong> A batch RPA keeps a legacy primary database and a new-schema secondary database
          consistent. <code>cdc_app.py</code> runs first (primary to secondary), and <code>cdc_crud.py</code> runs
          after it (secondary to primary). Both run hourly from GitHub Actions. The six rules cover inserts, updates,
          deletes, secondary-only edits that are kept, merges of changes to different columns, and conflicts: the
          primary wins, and each overwritten value is written to a conflict log in the secondary.
        </>
      }
    >
      <Cylinder x={40} y={125} w={240} h={110} title="Primary DB" sub={['legacy schema (source)']} />
      <Cylinder
        x={680}
        y={125}
        w={240}
        h={110}
        title="Secondary DB"
        sub={['new schema (target)', '+ mapping and conflict logs']}
      />
      <Box x={340} y={30} w={280} h={100} title="cdc_app.py" sub={['primary → secondary, runs first', '6 rules: insert, update, delete,', 'merge, conflicts (primary wins)']} />
      <Box x={340} y={230} w={280} h={100} title="cdc_crud.py" sub={['secondary → primary, runs second', 'reverse direction, same rules']} />
      <Arrow id="kronos-sync" d="M280,150 L340,110" lx={296} ly={108} anchor="end" label={['read changes']} />
      <Arrow id="kronos-sync" d="M620,110 L680,150" lx={652} ly={108} label={['write + log']} />
      <Arrow id="kronos-sync" d="M680,220 L620,260" lx={652} ly={252} label={['read changes']} />
      <Arrow id="kronos-sync" d="M340,260 L280,220" lx={296} ly={262} anchor="end" label={['write back']} />
    </Diagram>
  );
}

export function KronosNotificationsDiagram() {
  return (
    <Diagram
      id="kronos-notify"
      height={230}
      title="Shared Redis keyspace between the reallocation API and the NoSQL API"
      caption={
        <>
          <strong>A contract between two services.</strong> The reallocation API writes one Redis hash per
          notification, with a 7-day TTL. The NoSQL API lists them by scanning <code>usuario:*:notificacao:*</code>{' '}
          and reads <code>cMensagem</code> and <code>dCriacao</code>. Only the reallocation API sets{' '}
          <code>dCriacao</code>, so the listing depends on that writer. The NoSQL classes that build and expire these
          keys are my commits.
        </>
      }
    >
      <Box x={20} y={70} w={230} h={80} title="Reallocation API" sub={['writes one hash per notification']} />
      <Box x={320} y={50} w={330} h={120} title="Redis · keyspace" sub={['usuario:{id}:notificacao:{n}', 'fields: nCdUsuario, cMensagem, dCriacao', 'TTL 7 days (set by the writer)']} />
      <Box x={700} y={70} w={230} h={80} title="NoSQL API" sub={['scans usuario:*:notificacao:*', 'returns cMensagem and dCriacao']} mine />
      <Arrow id="kronos-notify" d="M250,110 L320,110" lx={285} ly={100} anchor="middle" label={['HSET']} />
      <Arrow id="kronos-notify" d="M650,110 L700,110" lx={675} ly={100} anchor="middle" label={['scan']} />
    </Diagram>
  );
}

export function KronosDiagrams() {
  return (
    <>
      <h3 className="t-headline diagram-group__title">System context</h3>
      <KronosContextDiagram />
      <h3 className="t-headline diagram-group__title">What happens each morning</h3>
      <KronosReallocationDiagram />
      <h3 className="t-headline diagram-group__title">Choosing the substitute</h3>
      <KronosSubstituteDiagram />
      <h3 className="t-headline diagram-group__title">Keeping two databases in sync</h3>
      <KronosSyncDiagram />
      <h3 className="t-headline diagram-group__title">Notifications across services</h3>
      <KronosNotificationsDiagram />
    </>
  );
}
