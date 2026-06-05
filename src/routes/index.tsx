import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: RouteComponent });

function RouteComponent() {
    const text: number = "Hello World";
    return <div>{text}</div>;
}
