// @ts-ignore
import './index.scss';
import React from 'react';
import ReactDOM from 'react-dom/client';
import type { Note } from 'note8-common';
import {App} from "./App";

const note: Note = {
    id: 0,
    content: "This is a test note!"
}

const notes = [note];

ReactDOM.createRoot(document.getElementById('root')!).render(<App notes={notes} />);
