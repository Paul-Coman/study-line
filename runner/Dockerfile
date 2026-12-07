# Kotlin runner: compiles a submission with kotlinc and runs it against the problem's test harness.
FROM eclipse-temurin:21-jdk-jammy
ARG KOTLIN_VERSION=2.4.21
RUN apt-get update && apt-get install -y --no-install-recommends curl unzip ca-certificates \
 && curl -fsSL -o /tmp/kotlin.zip "https://github.com/JetBrains/kotlin/releases/download/v${KOTLIN_VERSION}/kotlin-compiler-${KOTLIN_VERSION}.zip" \
 && unzip -q /tmp/kotlin.zip -d /opt && rm /tmp/kotlin.zip \
 && apt-get purge -y unzip && apt-get autoremove -y && rm -rf /var/lib/apt/lists/*
COPY src /src
COPY support /opt/support
RUN javac -d /opt/runner /src/Runner.java && javac -d /opt/harness /src/harness/*.java && rm -rf /src
ENV HOME=/tmp KOTLINC=/opt/kotlinc/bin/kotlinc KOTLIN_STDLIB=/opt/kotlinc/lib/kotlin-stdlib.jar HARNESS_DIR=/opt/harness SUPPORT_DIR=/opt/support PORT=8080
USER 65534:65534
EXPOSE 8080
CMD ["java", "-XX:+UseSerialGC", "-Xmx96m", "-cp", "/opt/runner", "Runner"]
