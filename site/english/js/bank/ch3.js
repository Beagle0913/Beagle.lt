/* Word bank content: Ch 3 The Versatility of RNA (Allison, Fundamental Molecular Biology). No DOM. */
(function (ENG) {
  'use strict';
  ENG.WB = ENG.WB || { chapters: [] };
  ENG.WB.chapters.push({
    ch: 3,
    title: 'The Versatility of RNA',
    sets: [
      {
        id: '3.1-1',
        sections: ['3.1', '3.2'],
        title: 'Introduction and the major types of RNA',
        items: [
          { id: '3.1-1-01', text: "The ___ describes information flowing from DNA to RNA to protein, through transcription and then translation.", answer: 'central dogma' },
          { id: '3.1-1-02', text: "The ___ is an essential component of every ribosome in the cell.", answer: 'rRNA' },
          { id: '3.1-1-03', text: "The ___ carries a copy of a gene's sequence to the cytoplasm, where it is translated into protein.", answer: 'mRNA' },
          { id: '3.1-1-04', text: "The ___ is 'charged' with one specific amino acid, which it then delivers for protein synthesis.", answer: 'tRNA' },
          { id: '3.1-1-05', text: "The ___ takes part in the splicing of pre-mRNA inside the nucleus.", answer: 'snRNA' },
          { id: '3.1-1-06', text: "In the nucleolus, the ___ takes part in the processing of rRNA.", answer: 'snoRNA' },
          { id: '3.1-1-07', text: "Each ___ pairs with a matching sequence in a target mRNA and usually silences the gene, by degradation or blocked translation.", answer: 'miRNA' },
          { id: '3.1-1-08', text: "The ___ of a tRNA is the triplet that base-pairs with a codon in the mRNA.", answer: 'anticodon', other: 'anticodons' },
          { id: '3.1-1-09', text: "Triplets in the mRNA that are read by tRNAs through base pairing are called ___.", answer: 'codons', other: 'codon' },
          { id: '3.1-1-10', text: "Each tRNA delivers its amino acid to the ___ that is currently translating the mRNA.", answer: 'ribosome', other: 'ribosomes' }
        ],
        extra: []
      },
      {
        id: '3.2-1',
        sections: ['3.2'],
        title: 'RNA in cellular processes: RNPs and ribozymes',
        items: [
          { id: '3.2-1-01', text: "Most of the RNA inside a eukaryotic cell is bound to protein in complexes called ___ (RNP) particles.", answer: 'ribonucleoprotein' },
          { id: '3.2-1-02', text: "In some RNPs, the RNA provides the ___, a framework on which proteins are assembled in an orderly way.", answer: 'scaffold', other: 'scaffolds' },
          { id: '3.2-1-03', text: "RNA molecules termed ___ can themselves catalyze chemical reactions in living cells.", answer: 'ribozymes', other: 'ribozyme' },
          { id: '3.2-1-04', text: "In ___, an RNA component and a reverse transcriptase protein work together to add repeats to the ends of chromosomes.", answer: 'telomerase' },
          { id: '3.2-1-05', text: "The ___ removes introns from nuclear pre-mRNA and is built from snRNAs and many proteins.", answer: 'spliceosome' },
          { id: '3.2-1-06', text: "The ___ generates the 5' end of mature tRNAs, and its RNA component is the catalyst, not the protein.", answer: 'RNase P' },
          { id: '3.2-1-07', text: "Protein targeting to the endoplasmic reticulum is mediated by the ___, which contains 7S RNA and six proteins.", answer: 'signal recognition particle' },
          { id: '3.2-1-08', text: "Many ___ have RNA genomes and either replicate themselves or replicate through a DNA intermediate.", answer: 'viruses', other: 'virus' },
          { id: '3.2-1-09', text: "In telomerase, the RNA is the ___ that the reverse transcriptase copies when it adds deoxynucleoside triphosphates.", answer: 'template' },
          { id: '3.2-1-10', text: "In ribonuclease P and the ribosome, the RNA itself is ___, not the protein.", answer: 'catalytic' }
        ],
        extra: []
      },
      {
        id: '3.3-1',
        sections: ['3.3'],
        title: 'Structural motifs of RNA: secondary structure',
        items: [
          { id: '3.3-1-01', text: "In RNA, base-paired helices are often called ___, and these are connected by single-stranded loops.", answer: 'stems', other: 'stem' },
          { id: '3.3-1-02', text: "The unpaired nucleotides at the end of a base-paired stem form the ___.", answer: 'hairpin loop' },
          { id: '3.3-1-03', text: "Unpaired nucleotides on only one strand interrupt a helix and form the ___.", answer: 'bulge' },
          { id: '3.3-1-04', text: "RNA double helices mostly adopt the right-handed ___ form, with 11 base pairs per turn.", answer: 'A-type' },
          { id: '3.3-1-05', text: "Because each ribose of RNA bears its extra ___, the B-type helix cannot form and the A-type helix results.", answer: "2'-hydroxyl group" },
          { id: '3.3-1-06', text: "RNA double helices often contain ___; more than 20 different types of them have been found.", answer: 'noncanonical base pairs', other: 'noncanonical base pair' },
          { id: '3.3-1-07', text: "A GU ___ pair is held by only two hydrogen bonds and requires a sideways shift of one base.", answer: 'wobble' },
          { id: '3.3-1-08', text: "RNA structures frequently involve ___, each formed when a third base interacts with a standard base pair.", answer: 'base triples', other: 'base triple' },
          { id: '3.3-1-09', text: "The ___ of an A-type RNA helix is shallow and broad, and its ribose 2'-OH groups are good hydrogen bond acceptors.", answer: 'minor groove', other: 'minor grooves' },
          { id: '3.3-1-10', text: "In a regular A-type RNA helix, the ___ is deep and narrow and poorly suited to specific interactions with ligands.", answer: 'major groove' }
        ],
        extra: []
      },
      {
        id: '3.3-2',
        sections: ['3.3'],
        title: 'Structural motifs of RNA: tRNA structure',
        items: [
          { id: '3.3-2-01', text: "Drawn flat, the secondary structure of tRNA resembles an upside-down ___.", answer: 'cloverleaf' },
          { id: '3.3-2-02', text: "The ___ takes part in recognition of the tRNA by the ribosome.", answer: 'T-loop' },
          { id: '3.3-2-03', text: "The ___ is recognized by the aminoacyl tRNA synthetases that load the tRNA with its amino acid.", answer: 'D-loop' },
          { id: '3.3-2-04', text: "The ___ pairs with the codon in the mRNA and is flanked by uracil on its 5' side.", answer: 'anticodon loop' },
          { id: '3.3-2-05', text: "On the whole, tRNAs carry more than 50 ___, from simple methylation to a complete restructuring of the purine ring.", answer: 'modified bases', other: 'modified base' },
          { id: '3.3-2-06', text: "The modified nucleoside ___ has an oxygen where adenosine has an amino group on carbon 6.", answer: 'inosine' },
          { id: '3.3-2-07', text: "The modified nucleoside ___ is a derivative of uridine in which nitrogen replaces the carbon at position 5 of the ring.", answer: 'pseudouridine' },
          { id: '3.3-2-08', text: "In the anticodon loop, a hydrogen bond from uridine to the phosphate of a nucleotide three positions away reverses the chain direction abruptly, forming the ___.", answer: 'U-turn' },
          { id: '3.3-2-09', text: "Whatever the amino acid it carries, each of the many ___ in a cell folds into the same general L-shaped three-dimensional structure.", answer: 'tRNAs', other: 'tRNA' },
          { id: '3.3-2-10', text: "The two coaxially stacked ___ of tRNA give the molecule its familiar L shape.", answer: 'arms', other: 'arm' }
        ],
        extra: []
      },
      {
        id: '3.3-3',
        sections: ['3.3'],
        title: 'Structural motifs of RNA: tertiary motifs and folding',
        items: [
          { id: '3.3-3-01', text: "When bases from two separate stems stack and align, the result looks like one continuous helix, an arrangement called ___.", answer: 'coaxial stacking' },
          { id: '3.3-3-02', text: "The ___ motif arises when a single-stranded loop pairs with a complementary sequence outside that loop.", answer: 'pseudoknot', other: 'pseudoknots' },
          { id: '3.3-3-03', text: "Telomerase RNA and many other RNAs contain ___, structures that look like knots even though the strand is not actually tied.", answer: 'pseudoknots', other: 'pseudoknot' },
          { id: '3.3-3-04', text: "In the ___ motif, single-stranded adenosines contact the minor grooves of RNA helices, in a precise lock-and-key fit.", answer: 'A-minor' },
          { id: '3.3-3-05', text: "The ___ motif, a stem loop with the sequence UUUU, is especially stable owing to base-stacking interactions in the loop.", answer: 'tetraloop', other: 'tetraloops' },
          { id: '3.3-3-11', text: "Researchers followed the folding of a large catalytic RNA with ___, in which hydroxyl radicals cut the backbone only where it is exposed to solvent.", answer: 'hydroxyl radical footprinting' },
          { id: '3.3-3-07', text: "In the ___ motif, 2'-OH groups of riboses in two helices hydrogen-bond to each other and stabilize the contact between minor grooves.", answer: 'ribose zipper' },
          { id: '3.3-3-08', text: "The ___ motif is an asymmetric internal loop within a helix, with a sharp bend in the phosphodiester backbone.", answer: 'kink-turn' },
          { id: '3.3-3-09', text: "In the ___ motif, two hairpin loops with complementary sequences base-pair with each other.", answer: 'kissing hairpin loop' },
          { id: '3.3-3-10', text: "Specific RNA-binding proteins act as ___ that prevent misfolding and aggregation of RNA.", answer: 'chaperones', other: 'chaperone' }
        ],
        extra: ['folding trap', 'native state', 'tertiary structure']
      }
    ]
  });
})(globalThis.ENG = globalThis.ENG || {});
