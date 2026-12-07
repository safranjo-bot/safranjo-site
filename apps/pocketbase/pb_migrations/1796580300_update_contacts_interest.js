migrate((app) => {
  const collection = app.findCollectionByNameOrId('contacts');
  const field = collection.fields.getByName('interest');
  field.values = ['Processos e controles', 'Prevenção a fraudes e dossiês', 'Análise documental automatizada', 'Análise documental com IA', 'Fluxos e apps de automação', 'Governança e auditoria', 'Treinamentos de fraude e PLD', 'Outros desafios'];
  app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId('contacts');
  const field = collection.fields.getByName('interest');
  field.values = ['Processos e controles', 'Prevenção a fraudes e dossiês', 'Análise documental com IA', 'Fluxos e apps de automação', 'Governança e auditoria', 'Treinamentos de fraude e PLD', 'Outros desafios'];
  app.save(collection);
});
