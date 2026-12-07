import java.math.BigInteger;
public class Harness_modpow extends HarnessBase {
    public static void main(String[] a) { new Harness_modpow().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "modPow"; }
    protected Class<?>[] params() { return new Class<?>[]{long.class, long.class, long.class}; }
    protected String signature() { return "fun modPow(x: Long, n: Long, m: Long): Long"; }
    protected Object reference(Object[] a) { long x = (Long) a[0], n = (Long) a[1], m = (Long) a[2]; return BigInteger.valueOf(x).mod(BigInteger.valueOf(m)).modPow(BigInteger.valueOf(n), BigInteger.valueOf(m)).longValue(); }
    protected void build() {
        add("example 1", true, 24L, 2L, 10L, 1000L);
        add("example 2", true, 0L, 7L, 0L, 1L);
        add("n = 0", false, 1L, 5L, 0L, 13L);
        add("negative base", false, null, -3L, 5L, 7L);
        add("big exponent", false, null, 3L, 1_000_000_000_000_000_000L, 1_000_000_007L);
        add("modulus near 2^31 (overflow trap)", false, null, 2_147_483_646L, 999_999_999_999L, 2_147_483_647L);
        add("base larger than modulus", false, null, 98_765_432_123L, 123_456_789L, 998_244_353L);
    }
}
