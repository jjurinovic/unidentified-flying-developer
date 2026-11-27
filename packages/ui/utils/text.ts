export const splitLastWord = (text: string): [string, string] => {
    const index = text.lastIndexOf(" ") + 1;
    return [text.slice(0, index), text.slice(index)];
};
