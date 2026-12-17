.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1221 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1221 demo
grafico:
	./bin/ara1221 grafico > assets/grafico.svg
serve:
	./bin/ara1221 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1221 grafico > /tmp/ara1221-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1221-grafico-check.svg
	./bin/ara1221 demo > /dev/null
	./bin/ara1221 diagnose exemplo/entregas.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
