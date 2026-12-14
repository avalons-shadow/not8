import React from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import type { Note } from 'note8-common';

export const App = ({notes}: {notes: Note[]}) => {
    return (
        <Container>
            <Row>
                <Col>
                    <header>
                        <h1>Not8 Basic Frontend Service</h1>
                    </header>
                </Col>
            </Row>
            <Row>
                <Col>
                    {notes.map(note => (
                        <Card key={note.id} className="mb-3 card-primary">
                            {note.title && <Card.Header>Note {note.title}</Card.Header>}
                            <Card.Body>
                                {note.content}
                            </Card.Body>
                        </Card>
                    ))}
                    {notes.length} notes
                </Col>
            </Row>
        </Container>
    );
}
