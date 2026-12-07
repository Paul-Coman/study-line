import java.lang.reflect.*;
import java.util.*;
/** Shared machinery for "design a class" problems driven by an op script "op arg arg;op arg". */
abstract class OpsHarness extends HarnessBase {
    protected abstract String cls();
    protected abstract Class<?>[] ctor();
    protected abstract Object[] ctorArgs(Object[] a);
    protected abstract String opsOf(Object[] a);
    /** Methods by op name: {opName, methodName, argTypes...} encoded as Method lookups. */
    protected abstract Method[] methods(Class<?> c) throws NoSuchMethodException;
    protected abstract String[] opNames();
    protected Object arg(Class<?> t, String s) { return t == int.class ? (Object) Integer.parseInt(s) : s; }
    protected Call target() throws ReflectiveOperationException {
        Class<?> c; try { c = Class.forName(cls()); } catch (ClassNotFoundException e) { throw new NoSuchMethodException(cls()); }
        Constructor<?> k = c.getConstructor(ctor()); Method[] ms = methods(c); String[] names = opNames();
        return a -> { Object o = k.newInstance(ctorArgs(a)); StringBuilder out = new StringBuilder();
            for (String op : opsOf(a).split(";")) { String[] p = op.trim().split(" ", -1); int mi = Arrays.asList(names).indexOf(p[0]); Method m = ms[mi]; Class<?>[] ts = m.getParameterTypes(); Object[] args = new Object[ts.length]; for (int i = 0; i < ts.length; i++) args[i] = arg(ts[i], p[i + 1]);
                Object r = m.invoke(o, args); if (m.getReturnType() != void.class) { if (out.length() > 0) out.append(','); out.append(r); } }
            return out.toString(); };
    }
    protected Object normalize(Object o) { if (o instanceof String s && s.length() > 200) return "hash " + s.hashCode() + " (" + s.split(",").length + " results)"; return o; }
}
