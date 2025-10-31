
export default  function proxy() {
    /*
         ⚠ ./proxy.universal.ts:3:25
        Ecmascript file had an error
          1 |
          2 | export default  function proxy() {
        > 3 |     console.log(Boolean(process?.versions?.bun))
            |                         ^^^^^^^^^^^^^^^^^
          4 | }
          5 |
          6 | export const config = {
        
        A Node.js API is used (process.versions at line: 3) which is not supported in the Edge Runtime.
        Learn more: https://nextjs.org/docs/api-reference/edge-runtime
     */
    console.log(Boolean(process?.versions?.bun))
}

export const config = {
  matcher: '/:path*',
}