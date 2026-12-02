import { useEffect } from 'react';

// Replaces the react-script-tag package (React 16 only). Adds a real <script> element to the
// page when the component mounts, so embeds like CodePen's ei.js run, and removes it on unmount.
export default function ScriptTag({ children, ...attribs }) {
    useEffect(() => {
        const script = document.createElement('script');
        Object.entries(attribs).forEach(([name, value]) => script.setAttribute(name, value));
        if (children) {
            script.text = children;
        }
        document.body.appendChild(script);
        return () => {
            script.remove();
        };
    }, []);
    return null;
}
