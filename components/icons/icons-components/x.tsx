interface XProps {
    w?: number;
    h?: number;
    color?: string;
}

export const X = ({ w = 22, h = 22, color = 'currentColor' }: XProps) => {
    return (
        <svg width={w} height={h} viewBox="0 0 300 271" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M236.71 0H300L182.86 113.34L300 271H207.86L128.57 179.41L40.71 271H0L128.57 150.66L0 0H92.86L164.29 89.59L236.71 0ZM220.57 243.34H247.14L79.71 25.66H51.43L220.57 243.34Z" fill={color} />
        </svg>
    );
};
