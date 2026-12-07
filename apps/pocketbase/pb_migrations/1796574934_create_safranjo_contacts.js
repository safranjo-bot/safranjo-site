migrate((app) => {
  try { app.findCollectionByNameOrId('contacts'); return; } catch (_) {}
  const collection = new Collection({
    name: 'contacts', type: 'base', listRule: null, viewRule: null,
    createRule: '@request.body.consent = true', updateRule: null, deleteRule: null,
    fields: [
      { name: 'name', type: 'text', required: true, max: 120 },
      { name: 'company', type: 'text', required: true, max: 160 },
      { name: 'email', type: 'email', required: true },
      { name: 'phone', type: 'text', max: 30 },
      { name: 'interest', type: 'select', required: true, maxSelect: 1, values: ['Processos e controles', 'Prevenção a fraudes e dossiês', 'Análise documental com IA', 'Fluxos e apps de automação', 'Governança e auditoria', 'Treinamentos de fraude e PLD', 'Outros desafios'] },
      { name: 'message', type: 'text', required: true, min: 10, max: 5000 },
      { name: 'consent', type: 'bool', required: true },
      { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
      { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
    ],
  });
  app.save(collection);
}, (app) => { const collection = app.findCollectionByNameOrId('contacts'); app.delete(collection); });
