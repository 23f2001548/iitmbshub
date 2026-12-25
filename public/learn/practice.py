"""practice.py: a pretend chat model for learning LangGraph.

No key, no internet, no cost. It looks for words in your message and gives a
ready-made reply, so everybody sees the same results. It does not think.

To use a real model, make a file called .env next to your program:
    MODEL=provider:model-name
    ...and the key that provider gave you
Every lesson then runs on the real model. No other change is needed.
"""
import json, math, os, re, time, uuid
from typing import Any, get_args

from langchain_core.embeddings import Embeddings
from langchain_core.language_models import BaseChatModel
from langchain_core.messages import AIMessage, AIMessageChunk
from langchain_core.outputs import ChatGeneration, ChatGenerationChunk, ChatResult
from langchain_core.runnables import RunnableLambda

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

# ---------- small helpers ----------
STOP = set("a an the is are was were be of to in on for and or i you we it my your me our do does did how what who when where why which can could "
           "many much per with from this that at by as if not no get will should have has us so there their".split())


def words(text):
    """Useful words only, with a simple cut so that 'leaves' and 'leave' match."""
    return [w.rstrip("s") for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOP]


def between(text, start, end=None):
    """The part of text after start (and before end)."""
    if start.lower() not in text.lower():
        return ""
    part = text[text.lower().index(start.lower()) + len(start):]
    if end and end in part:
        part = part[: part.index(end)]
    return part.strip(" :.\"'\n")


# ---------- ready-made texts ----------
FACTS = [
    ("moon", "The moon is about 384,400 km from the earth."),
    ("capital of india", "The capital of India is New Delhi."),
    ("capital of peru", "The capital of Peru is Lima."),
    ("gradient descent", "Gradient descent is like walking down a foggy hill. You feel which way the ground drops, take a small step that way, and repeat until the ground is flat."),
    ("artificial intelligence", "Artificial intelligence means teaching computers to do tasks that normally need human thinking."),
    ("langgraph", "LangGraph is a library for building AI programs as a graph of small steps that share one state."),
    ("recipe", "Heat oil, add onions and spices, add the vegetables, cover, and cook for ten minutes."),
]
JOKES = {
    "pizza": "Why did the pizza go to the doctor? It was feeling a little cheesy.",
    "samosa": "Why did the samosa stay calm in the hot oil? It was used to being under pressure.",
}
TWEETS = [
    "Why is Indian Railways like life? Because it is always late!",
    "Indian Railways is always late, but we still love it.",
    "Indian Railways gave me a window seat, three new uncles and full details of everyone's property dispute. I only paid for the seat.",
]
HINDI = {
    "Artificial intelligence means teaching computers to do tasks that normally need human thinking.":
        "आर्टिफिशियल इंटेलिजेंस का मतलब है कंप्यूटर को वे काम सिखाना जिनमें आम तौर पर इंसानी सोच लगती है।",
    "The capital of India is New Delhi.": "भारत की राजधानी नई दिल्ली है।",
}
GOOD = "love great smooth easy amazing excellent happy perfect best thank".split()
BAD = "crash error slow bad worst broken frustrating angry fail refund freeze lost useless".split()
SEARCH = ("search_handbook", "search_my_file")  # tools that look inside a document
STOCKS = {"apple": "AAPL", "google": "GOOGL", "youtube": "GOOGL", "tesla": "TSLA"}


def human_texts(messages):
    return [str(m.content) for m in messages if m.type == "human"]


def plain_reply(messages):
    """Answer in text. The newest message decides, older ones are the memory."""
    last = str(messages[-1].content)
    low = last.lower()
    older = human_texts(messages)[:-1]
    system = " ".join(str(m.content) for m in messages if m.type == "system")

    # writing jobs
    if "outline" in low and "write" not in low:
        topic = between(last, "topic") or between(last, "about") or "this topic"
        return f"1. What {topic} means\n2. Why it matters now\n3. Two real examples\n4. Problems to solve\n5. What comes next"
    if "write" in low and "outline" in low:
        points = re.findall(r"^\d\. (.+)$", last, re.M)
        return "\n".join(f"{p}: here is one short paragraph on this point." for p in points)
    if "write" in low and "section" in low:
        name = between(last, "section", "\n")
        return f"## {name}\nThis part explains {name.lower()} in simple words, with one example."
    if "improve" in low and "tweet" in low or "write" in low and "tweet" in low:
        now = next((i for i, t in enumerate(TWEETS) if t in last), -1)
        return TWEETS[min(now + 1, 2)]
    if "job description" in low:
        if "fresher" in low or "feedback" in low:
            return "Backend engineer, remote, 0 to 4 years, freshers welcome. Python, SQL and APIs."
        return "Backend engineer, remote, 2 to 4 years. Python, SQL and APIs."
    if "explain" in low and "joke" in low:
        joke = between(last, "joke:") or last
        word = "'cheesy' means both 'full of cheese' and 'silly'" if "cheesy" in joke else "'under pressure' fits both cooking and a stressful job"
        return f"The joke plays on two meanings: {word}."
    if "joke" in low:
        topic = next((t for t in JOKES if t in low), None)
        return JOKES.get(topic, "Why did the computer go home early? It had a virus.")
    if "linkedin post" in low:
        topic = between(last, "about", "\n") or "my project"
        extra = between(last, "change this:")
        return f"This week I learned {topic}. The hard part was starting. The fun part was seeing it run." + (f" ({extra})" if extra else "")
    if "translate" in low and "hindi" in low:
        return next((h for e, h in HINDI.items() if e in last), "(practice model) मुझे सिर्फ़ कुछ तैयार वाक्य आते हैं।")
    if "thank-you" in low or "thank you message" in low:
        return "Thank you so much! It makes our day to hear this. Would you leave the same note on our website?"
    if "sorry message" in low or "unhappy customer" in low:
        issue = between(last, "issue:", ",") or "problem"
        fast = " Our team is on it right now." if "high" in low else " We will write back within two days."
        return f"We are really sorry about this {issue} problem.{fast} Please send us your phone model so that we can fix it for you."
    if "combine" in low and "feedback" in low:
        return "Good start. Fix the spelling, add one real example with numbers, and give every idea its own paragraph."
    if "summar" in low:
        facts = [s.strip() for t in human_texts(messages) + [last] for s in re.split(r"[.\n]", t)
                 if re.search(r"\b(my name is|i am|i like|i live|i study|i want)\b", s.lower())]
        facts = list(dict.fromkeys(re.sub(r"^(human|user):\s*", "", f, flags=re.I) for f in facts))
        return "What we know so far: " + "; ".join(facts) + "." if facts else "A short talk, nothing special to remember."

    # answering from given text
    if "context:" in low:
        question, context = between(last, "question:", "\n"), between(last, "context:")
        return best_sentence(question, context) or "The notes do not say."

    # normal chat
    everything = " . ".join(older + [last]) + " . " + system
    if "my name" in low and "?" in last:
        found = re.findall(r"name is (\w+)", everything, re.I)
        return f"Your name is {found[-1]}." if found else "I don't know your name yet."
    if found := re.search(r"my name is (\w+)", last, re.I):
        return f"Hi {found[1]}! How can I help you?"
    if "suggest" in low or "recommend" in low:
        likes = re.findall(r"(?:likes?|loves?|prefers?) ([\w ]+)", everything, re.I)
        return f"Since you like {likes[-1].strip()}, start with a small project about it." if likes else "Start with a small project you would use yourself."
    for key, answer in FACTS:
        if key in low:
            return answer
    if low.split() and low.split()[0].strip("!,.") in ("hi", "hello", "hey", "namaste"):
        return "Hello! How can I help you?"
    return "(practice model) I only know a few ready-made answers. Add a real model to talk about anything."


def best_sentence(question, context):
    """The sentence that shares the most words with the question."""
    want = set(words(question))
    parts = [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n", context) if len(s.split()) > 3]
    scored = max(((len(want & set(words(s))), -i, s) for i, s in enumerate(parts)), default=(0, 0, ""))
    return scored[2] if scored[0] >= max(1, len(want) // 2) else ""


# ---------- filling a form (structured output) ----------
def fill(schema, prompt):
    """Give every field of a Pydantic class a sensible value."""
    text = prompt if isinstance(prompt, str) else str(prompt[-1].content if isinstance(prompt, list) else prompt)
    low, fields = text.lower(), set(schema.model_fields)
    got = {}
    if {"score", "feedback"} <= fields:
        essay = between(text, "essay:") or text
        n = len(essay.split())
        if "language" in low:
            slips = [w for w in ("recieve", "definately", "alot", "goverment", "teh", "becuase") if w in essay.lower()]
            got = dict(score=max(2, 9 - 2 * len(slips)), feedback="Spelling to fix: " + ", ".join(slips) if slips else "Clean grammar and spelling.")
        elif "depth" in low or "analysis" in low:
            deep = len(re.findall(r"\d+|because|for example|however", essay.lower()))
            got = dict(score=min(9, 3 + 2 * deep), feedback="Good reasons and facts." if deep > 2 else "Claims need facts and reasons.")
        elif "clarity" in low or "thought" in low:
            paras = len([p for p in essay.split("\n") if p.strip()])
            got = dict(score=min(9, 4 + 2 * paras), feedback="Easy to follow." if paras > 1 else "One long block. Split it into paragraphs.")
        else:
            got = dict(score=min(9, 4 + n // 12), feedback="Covers every point of the outline.")
    elif {"evaluation", "feedback"} <= fields:
        tweet = between(text, "tweet:") or text
        if "?" in tweet and "because" in tweet.lower():
            got = dict(evaluation="needs_improvement", feedback="Question and answer jokes feel old. Say it as a plain line.")
        elif len(tweet.split()) < 14:
            got = dict(evaluation="needs_improvement", feedback="Too general. Add one detail that only a passenger would know.")
        else:
            got = dict(evaluation="approved", feedback="Fresh, specific and short.")
    elif "sentiment" in fields:
        good, bad = (sum(w in low for w in ws) for ws in (GOOD, BAD))
        got = dict(sentiment="positive" if good > bad else "negative")
    elif {"issue_type", "tone", "urgency"} <= fields:
        got = dict(issue_type="Bug" if re.search("crash|error|freeze|broken", low) else "Performance" if "slow" in low else "UX" if "confus" in low else "Other",
                   tone="angry" if re.search("worst|useless|angry", low) else "frustrated" if re.search("frustrat|again|every time", low) else "calm",
                   urgency="high" if re.search("today|now|urgent|every time|lost", low) else "low")
    elif "sections" in fields:
        topic = between(text, "about", "\n") or "this topic"
        n = 5 if "detailed" in low else 3
        got = dict(sections=[f"What {topic} is", "A simple example", "Common mistakes", "Tools to try", "What to learn next"][:n])
    elif "relevant" in fields:
        q, doc = words(between(text, "question:", "\n")), words(between(text, "text:") or between(text, "document:"))
        got = dict(relevant=len(set(q) & set(doc)) >= max(1, math.ceil(0.7 * len(set(q)))))
    elif "supported" in fields:
        ans, ctx = words(between(text, "answer:", "\n")), set(words(between(text, "context:")))
        got = dict(supported=bool(ans) and sum(w in ctx for w in ans) >= 0.7 * len(ans))
    elif "correct" in fields:
        ref, ans = set(words(between(text, "right answer:", "\n"))), set(words(between(text, "given answer:", "\n")))
        got = dict(correct=len(ref & ans) >= 0.6 * len(ref))
    elif "facts" in fields:
        said = between(text, "message:") or text
        got = dict(facts=[s.strip() for s in re.split(r"[.!\n]", said) if re.match(r"(i |my )", s.strip().lower()) and "?" not in s])
    elif "steps" in fields:
        got = dict(steps=["Find the facts", "Write a first draft", "Check the draft"])
    elif "next" in fields:
        options = [o for o in get_args(schema.model_fields["next"].annotation)]
        done = low.split("work so far:")[-1]
        order = [o for o in options if o not in ("FINISH", "finish")]
        got = dict(next=next((o for o in order if f"[{o}]" not in done), options[-1]))
    for name, field in schema.model_fields.items():
        if name not in got and field.is_required():
            choices = get_args(field.annotation)
            got[name] = choices[0] if choices else {int: 5, float: 5.0, bool: True, list: []}.get(field.annotation, "ready-made text")
    return schema(**got)


# ---------- choosing a tool ----------
def tool_choice(messages, tools):
    """The next tool to call, or None when the results are enough."""
    start = max(i for i, m in enumerate(messages) if m.type == "human")
    question, low = str(messages[start].content), str(messages[start].content).lower()
    after = messages[start + 1:]
    done = {m.name: str(m.text) for m in after if m.type == "tool"}
    ops = {"+": ("add", "plus"), "-": ("subtract", "minus"), "*": ("multiply", "times"), "/": ("divide", "divided")}

    def can(name):
        return name in tools and name not in done

    if can("web_search") and re.search(r"who owns|latest|news|today|weather", low):
        return "web_search", {"query": question.split("?")[0].strip()}
    company = next((c for c in STOCKS if c in low), None)
    if company and can("buy_stock") and re.search(r"\bbuy\b", low):
        return "buy_stock", {"symbol": STOCKS[company], "quantity": int((re.findall(r"\d+", low) or [1])[0])}
    if company and can("get_stock_price") and re.search("price|cost|stock", low) and "buy" not in low:
        return "get_stock_price", {"symbol": STOCKS[company]}
    shares = re.search(r"(\d+) shares", low)
    if shares and can("calculator") and "get_stock_price" in done:
        price = float(re.findall(r"\d+\.\d+|\d+", done["get_stock_price"])[0])
        return "calculator", {"a": price, "b": int(shares[1]), "operation": "multiply"}
    sum_ = re.search(r"(\d+(?:\.\d+)?)\s*([-+*/x×]|plus|minus|times|divided by)\s*(\d+(?:\.\d+)?)", low)
    if sum_:
        sign = {"x": "*", "×": "*", "plus": "+", "minus": "-", "times": "*", "divided by": "/"}.get(sum_[2], sum_[2])
        a, b, name = float(sum_[1]), float(sum_[3]), ops[sign][0]
        a, b = (int(a) if a == int(a) else a), (int(b) if b == int(b) else b)
        if can("calculator"):
            return "calculator", {"a": a, "b": b, "operation": name}
        if can(name):
            return name, {"a": a, "b": b}
    if can("add_expense") and re.search("add|spent", low) and re.search(r"\d", low):
        what = between(question, " for ") or "something"
        return "add_expense", {"item": what.split(" on ")[0], "amount": float(re.findall(r"\d+", low)[0])}
    if can("total_expenses") and re.search("total|how much|spent", low) and "add" not in low:
        return "total_expenses", {}
    for name in SEARCH:
        if can(name) and "?" in question and not sum_ and not company and "my name" not in low:
            return name, {"query": question}
    if can("save_note") and "note" in low:
        return "save_note", {"text": between(question, "note that") or question}
    return None


def tidy(number):
    """466302.0 becomes 466302."""
    return number[:-2] if number.endswith(".0") else number


def after_tools(messages):
    """Turn the tool results into a friendly sentence."""
    start = max(i for i, m in enumerate(messages) if m.type == "human")
    question = str(messages[start].content)
    done = {m.name: str(m.text) for m in messages[start + 1:] if m.type == "tool"}
    parts = []
    if "web_search" in done:
        parts.append(done["web_search"].split(". ")[0].rstrip(".") + ".")
    if "get_stock_price" in done:
        parts.append(f"One share costs {re.findall(r'[$₹]?[0-9.]+[0-9]', done['get_stock_price'])[0]}.")
    if "calculator" in done:
        n = re.findall(r"-?\d+(?:\.\d+)?", done["calculator"])
        shares = re.search(r"(\d+) shares", question.lower())
        parts.append((f"{shares[1]} shares cost ${float(n[-1]):,.2f}." if shares and "get_stock_price" in done else f"The answer is {tidy(n[-1])}.") if n else done["calculator"])
    for name in SEARCH:
        if name in done:
            here = "handbook" if name == "search_handbook" else "file"
            parts.append(done[name] if done[name].startswith("No file") else best_sentence(question, done[name]) or f"The {here} does not say.")
    for name in done:
        if name not in ("web_search", "get_stock_price", "calculator", *SEARCH):
            parts.append(f"The answer is {tidy(done[name])}." if re.fullmatch(r"-?[\d.]+", done[name]) else done[name].rstrip(".") + ".")
    return " ".join(parts)


# ---------- the model itself ----------
class PracticeModel(BaseChatModel):
    tools: list = []
    delay: float = 0.0  # seconds per word, to feel like a real model

    @property
    def _llm_type(self) -> str:
        return "practice"

    def bind_tools(self, tools, **kwargs):
        names = [getattr(t, "name", None) or getattr(t, "__name__", None) or t.get("name", "") for t in tools]
        return self.model_copy(update={"tools": names})

    def with_structured_output(self, schema, **kwargs):
        return RunnableLambda(lambda prompt: fill(schema, prompt), name="practice_form")

    def _reply(self, messages):
        call = tool_choice(messages, self.tools) if self.tools and any(m.type == "human" for m in messages) else None
        calls = [{"name": call[0], "args": call[1], "id": "call_" + uuid.uuid4().hex[:6], "type": "tool_call"}] if call else []
        text = "" if call else after_tools(messages) if messages[-1].type == "tool" else plain_reply(messages)
        used = {"input_tokens": sum(len(str(m.content).split()) for m in messages), "output_tokens": len(text.split()) or 5}
        return AIMessage(content=text, tool_calls=calls, usage_metadata={**used, "total_tokens": sum(used.values())})

    def _generate(self, messages, stop=None, run_manager=None, **kwargs):
        answer = self._reply(messages)
        time.sleep(self.delay * len(str(answer.content).split()))
        return ChatResult(generations=[ChatGeneration(message=answer)])

    def _stream(self, messages, stop=None, run_manager=None, **kwargs):
        answer = self._reply(messages)
        pieces = re.findall(r"\S+\s*", answer.content) or [""]
        for i, piece in enumerate(pieces):
            time.sleep(self.delay)
            end = i == len(pieces) - 1
            calls = [{"name": c["name"], "args": json.dumps(c["args"]), "id": c["id"], "index": 0} for c in answer.tool_calls] if end else []
            chunk = AIMessageChunk(content=piece, tool_call_chunks=calls, usage_metadata=answer.usage_metadata if end else None)
            if run_manager:
                run_manager.on_llm_new_token(piece, chunk=ChatGenerationChunk(message=chunk))
            yield ChatGenerationChunk(message=chunk)


class PracticeEmbeddings(Embeddings):
    """Turns text into numbers by counting words. Real embeddings also know that 'holiday' is close to 'leave'."""

    def embed_query(self, text):
        vector = [0.0] * 512
        for w in words(text):
            vector[sum(ord(c) * 31**i for i, c in enumerate(w)) % 512] += 1.0
        size = math.sqrt(sum(v * v for v in vector)) or 1.0
        return [v / size for v in vector]

    def embed_documents(self, texts):
        return [self.embed_query(t) for t in texts]


def get_model():
    """The real model named in .env, or the practice model."""
    if name := os.getenv("MODEL"):
        from langchain.chat_models import init_chat_model
        return init_chat_model(name)
    return PracticeModel()


model = get_model()
embeddings = PracticeEmbeddings()
