import Column from "../Column/Column";
import Card from "../Card/Card";

function Main() {
  return (
    <main className="main">
      <div className="container">
        <div className="main__block">
          <div className="main__content">
            <Column title="Без статуса">
              <Card color="_orange" category="Web Design" title="Название задачи" date="30.10.23" />
              <Card color="_green" category="Research" title="Название задачи" date="30.10.23" />
              <Card color="_orange" category="Web Design" title="Название задачи" date="30.10.23" />
              <Card color="_purple" category="Copywriting" title="Название задачи" date="30.10.23" />
              <Card color="_orange" category="Web Design" title="Название задачи" date="30.10.23" />
            </Column>
            <Column title="Нужно сделать">
              <Card color="_green" category="Research" title="Название задачи" date="30.10.23" />
            </Column>
            <Column title="В работе">
              <Card color="_green" category="Research" title="Название задачи" date="30.10.23" />
              <Card color="_purple" category="Copywriting" title="Название задачи" date="30.10.23" />
              <Card color="_orange" category="Web Design" title="Название задачи" date="30.10.23" />
            </Column>
            <Column title="Тестирование">
              <Card color="_green" category="Research" title="Название задачи" date="30.10.23" />
            </Column>
            <Column title="Готово">
              <Card color="_green" category="Research" title="Название задачи" date="30.10.23" />
            </Column>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Main;
