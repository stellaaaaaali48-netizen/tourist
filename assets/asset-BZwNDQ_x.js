function s(t=""){return t?/^(https?:)?\/\//i.test(t)||t.startsWith("data:")?t:`/tourist/${String(t).replace(/^\//,"")}`:""}export{s as a};
