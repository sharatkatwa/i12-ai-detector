from utils.split_paragraph import split_paragraphs
from utils.nlp import get_doc
import re
import statistics

# count content words( nouns, verbs, adjectives, adverbs)
def count_content_words(doc):
   content_words = 0
   for token in doc:
        if token.pos_ in [
        "NOUN",
        "VERB",
        "ADJ",
        "ADV"
        ]:
            content_words += 1
   return content_words

def calculate_metrics(text: str):
    words = text.split()
    doc = get_doc(text)
    content_words = count_content_words(doc)
    
    pos_counts = {
        "NOUN": 0,
        "VERB": 0,
        "ADJ": 0,
        "ADV": 0,
        "PRON": 0
    }

    for token in doc:
        if token.pos_ in pos_counts:
            pos_counts[token.pos_] += 1 
   
    word_count = len(words)
     
    lexical_density = (
    content_words / word_count
    if word_count
    else 0
)
    # calculate unique words
    unique_words = len(set(word.lower() for word in words))
    
    # calculate type token ratio
    type_token_ratio = (
    unique_words / word_count
    if word_count
    else 0
)
    
    # split sentences by . ! ? and remove empty strings
    sentences = re.split(r"[.!?]+", text)
    sentences = [s for s in sentences if s.strip()]
    
    # calculate sentence length to check variation in sentences
    sentence_lengths = [
    len(sentence.split())
    for sentence in sentences
    ]   
    
    sentence_length_variation = (
    statistics.stdev(sentence_lengths)
    if len(sentence_lengths) > 1
    else 0
)
    
    # split paragraphs and remove empty strings
    paragraphs = split_paragraphs(text)
    
    sentence_count = len(sentences)
    paragraph_count = len(paragraphs)
    character_count = len(text)
    
    # calculate average word length
    average_word_length = (
        sum(len(word) for word in words) / word_count
        if word_count
        else 0
    )   
    
    average_sentence_length = (
        word_count / sentence_count
        if sentence_count
        else 0
    )
    
    reading_time = round(word_count / 200, 1)
    
    
     
    return {
        "basic_statistics":{
            "word_count": word_count,
            "sentence_count": sentence_count,
            "paragraph_count": paragraph_count,
            "character_count": character_count,
            "reading_time_minutes": reading_time,
            "average_word_length": round(average_word_length, 2),
        },
        "writing_style":{
            "vocabulary_diversity": round(type_token_ratio, 2),
            "average_sentence_length": round(average_sentence_length, 2),
            "sentence_length_variation": round(sentence_length_variation,2),
            "lexical_density": round(lexical_density,2),
            "unique_words": unique_words,
            "content_words": content_words
        },
        "language_analysis":{
            "noun_count": pos_counts["NOUN"],
            "verb_count": pos_counts["VERB"],
            "adjective_count": pos_counts["ADJ"],
            "adverb_count": pos_counts["ADV"],
            "pronoun_count": pos_counts["PRON"]
            },

        
       
    }