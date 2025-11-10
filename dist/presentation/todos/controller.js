"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodosController = void 0;
const todos = [
    { id: 1, text: 'Buy milk', completedAt: new Date() },
    { id: 2, text: 'Buy bread', completedAt: null },
    { id: 3, text: 'Buy butter', completedAt: new Date() },
];
class TodosController {
    //* DI
    constructor() { }
    getTodos = (req, res) => {
        return res.json(todos);
    };
    getTodoById = (req, res) => {
        const id = Number(req.params.id);
        if (isNaN(Number(req.params.id)))
            return res.status(400).json({ error: 'ID argument is not a number' });
        //      const id = +req.params.id;
        //        console.log(id, 10);
        const todo = todos.find(todo => todo.id === id);
        //        res.json({id});
        //        res.json( todo );
        (todo)
            ? res.json(todo)
            : res.status(404).json({ error: `TODO with id ${id} not found` });
    };
    createTodo = (req, res) => {
        //       res.json('POST create todo');
        const { text } = req.body;
        if (!text)
            return res.status(400).json({ error: 'Text property is required ' });
        const newTodo = {
            id: todos.length + 1,
            text: text,
            completedAt: null,
        };
        todos.push(newTodo);
        res.json(newTodo);
    };
    updateTodo = (req, res) => {
        //        const id = +req.params.id;
        const id = Number(req.params.id);
        console.log('No esta recibiendo datos en el cuerpo de la solicitud:');
        console.log(id);
        if (isNaN(Number(req.params.id)))
            return res.status(400).json({ error: 'ID argument is not a number' });
        const todo = todos.find(todo => todo.id === id);
        if (!todo)
            return res.status(404).json({ error: `Todo with id ${id} not found` });
        const { text, completedAt } = req.body;
        todo.text = text || todo.text;
        (completedAt === 'null')
            ? todo.completedAt = null
            : todo.completedAt = new Date(completedAt || todo.completedAt);
        //! OJO, Referencia
        //todos.forEach( (todo, index) =>{
        //    if (todo.id === id ) {
        //        todos[index] = todo;
        //    }
        //} )
        res.json(todo);
    };
    deleteTodo = (req, res) => {
        const id = Number(req.params.id);
        //    const id = +req.params.id;
        console.log(`id: ${id}`);
        const todo = todos.find(todo => todo.id === id);
        if (!todo)
            return res.status(404).json({ error: `Todo with is ${id} not found` });
        todos.splice(todos.indexOf(todo), 1);
        res.json(todo);
    };
}
exports.TodosController = TodosController;
//# sourceMappingURL=controller.js.map