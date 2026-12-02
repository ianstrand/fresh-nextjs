import React from 'react';
import parse, { domToReact } from 'html-react-parser';
import ScriptTag from './scriptTag';
import Link from './link';
import _ from 'lodash';

export default function htmlToReact(html) {
    if (!html) {
        return null;
    }
    const options = {
        replace: (node) => {
            if (node.type === 'script') {
                // React does not run <script> tags it renders, so load them with ScriptTag instead
                const code = _.map(node.children, 'data').join('');
                return <ScriptTag {...node.attribs}>{code}</ScriptTag>;
            } else if (node.type === 'tag' && node.name === 'a') {
                const href = node.attribs.href;
                const props = _.omit(node.attribs, 'href');
                // use Link only if there are no custom attributes like style, class, and what's not that might break react
                if (_.isEmpty(props)) {
                    return <Link href={href}>{domToReact(node.children, options)}</Link>;
                }
            }
        }
    };
    return parse(html, options);
}
